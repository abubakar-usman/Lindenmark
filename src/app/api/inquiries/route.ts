import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import path from "path";
import { mkdir, writeFile } from "fs/promises";
import { prisma } from "@/lib/prisma";
import {
  ALLOWED_ATTACHMENT_EXTENSIONS,
  ALLOWED_ATTACHMENT_MIMES,
  MAX_ATTACHMENT_BYTES,
  inquirySchema,
} from "@/lib/validators";
import { checkRateLimit } from "@/lib/rate-limit";
import { sendInquiryNotifications } from "@/lib/email";
import { BRAND_CONFIG } from "@/config/brand";

function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return req.headers.get("x-real-ip") || "unknown";
}

async function generateUniqueReferenceCode(): Promise<string> {
  const year = new Date().getFullYear();
  for (let i = 0; i < 6; i++) {
    const num = crypto.randomInt(1000, 9999);
    const code = `${BRAND_CONFIG.referencePrefix}-${year}-${num}`;
    const existing = await prisma.inquiry.findUnique({
      where: { referenceCode: code },
      select: { id: true },
    });
    if (!existing) return code;
  }
  return `${BRAND_CONFIG.referencePrefix}-${year}-${Date.now().toString().slice(-5)}`;
}

export async function POST(req: NextRequest) {
  try {
    const ip = getClientIp(req);
    const rate = checkRateLimit(`inquiry:${ip}`, 5, 15 * 60 * 1000);
    if (!rate.allowed) {
      return NextResponse.json(
        { error: "Too many inquiry attempts. Please try again in 15 minutes." },
        { status: 429 }
      );
    }

    const contentType = req.headers.get("content-type") || "";
    let rawFields: Record<string, unknown> = {};
    let uploadedFile: File | null = null;

    if (contentType.includes("multipart/form-data")) {
      const formData = await req.formData();
      rawFields = {
        inquiryType: String(formData.get("inquiryType") || "GENERAL"),
        fullName: String(formData.get("fullName") || ""),
        businessEmail: String(formData.get("businessEmail") || ""),
        phone: String(formData.get("phone") || ""),
        organization: String(formData.get("organization") || ""),
        roleTitle: String(formData.get("roleTitle") || ""),
        countryRegion: String(formData.get("countryRegion") || ""),
        practiceSlug: String(formData.get("practiceSlug") || ""),
        urgency: String(formData.get("urgency") || "Standard (2-4 weeks)"),
        messageBrief: String(formData.get("messageBrief") || ""),
        privacyConsent: formData.get("privacyConsent") === "true",
        marketingOptIn: formData.get("marketingOptIn") === "true",
        websiteHoneypot: String(formData.get("websiteHoneypot") || ""),
      };
      const maybeFile = formData.get("attachment");
      if (maybeFile instanceof File && maybeFile.size > 0) {
        uploadedFile = maybeFile;
      }
    } else {
      rawFields = await req.json();
    }

    // Anti-spam honeypot
    if (
      typeof rawFields.websiteHoneypot === "string" &&
      rawFields.websiteHoneypot.trim().length > 0
    ) {
      return NextResponse.json({ error: "Invalid submission" }, { status: 400 });
    }

    const parsed = inquirySchema.safeParse(rawFields);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error: "Validation failed",
          fieldErrors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    let attachmentName: string | null = null;
    let attachmentPath: string | null = null;
    let attachmentMime: string | null = null;
    let attachmentSize: number | null = null;

    if (uploadedFile) {
      if (uploadedFile.size > MAX_ATTACHMENT_BYTES) {
        return NextResponse.json(
          { error: "Attachment exceeds 10 MB limit." },
          { status: 400 }
        );
      }

      const ext = path.extname(uploadedFile.name).toLowerCase();
      if (
        !ALLOWED_ATTACHMENT_EXTENSIONS.includes(
          ext as (typeof ALLOWED_ATTACHMENT_EXTENSIONS)[number]
        )
      ) {
        return NextResponse.json(
          {
            error:
              "Unsupported file extension. Allowed: .pdf, .doc, .docx, .xlsx, .pptx",
          },
          { status: 400 }
        );
      }

      const mime = uploadedFile.type;
      if (mime && !ALLOWED_ATTACHMENT_MIMES.has(mime)) {
        return NextResponse.json(
          { error: "Unsupported MIME type for attachment." },
          { status: 400 }
        );
      }

      // Store strictly OUTSIDE /public with UUID filename
      const storageDir = path.join(process.cwd(), "storage", "rfp-uploads");
      await mkdir(storageDir, { recursive: true });
      const storedFilename = `${crypto.randomUUID()}${ext}`;
      const fullStoragePath = path.join(storageDir, storedFilename);
      const buffer = Buffer.from(await uploadedFile.arrayBuffer());
      await writeFile(fullStoragePath, buffer);

      attachmentName = path.basename(uploadedFile.name).slice(0, 180);
      attachmentPath = storedFilename;
      attachmentMime = mime || "application/octet-stream";
      attachmentSize = uploadedFile.size;
    }

    const referenceCode = await generateUniqueReferenceCode();
    const data = parsed.data;

    const inquiry = await prisma.inquiry.create({
      data: {
        referenceCode,
        inquiryType: data.inquiryType,
        fullName: data.fullName,
        businessEmail: data.businessEmail.toLowerCase(),
        phone: data.phone || null,
        organization: data.organization,
        roleTitle: data.roleTitle || null,
        countryRegion: data.countryRegion,
        practiceSlug: data.practiceSlug || null,
        urgency: data.urgency,
        messageBrief: data.messageBrief,
        attachmentName,
        attachmentPath,
        attachmentMime,
        attachmentSize,
        privacyConsent: true,
        marketingOptIn: Boolean(data.marketingOptIn),
        status: "NEW",
        sourceIp: ip,
      },
    });

    if (data.marketingOptIn) {
      await prisma.newsletterSubscriber.upsert({
        where: { email: data.businessEmail.toLowerCase() },
        update: { fullName: data.fullName, active: true },
        create: {
          email: data.businessEmail.toLowerCase(),
          fullName: data.fullName,
          source: "contact_opt_in",
          active: true,
        },
      });
    }

    await sendInquiryNotifications({
      referenceCode: inquiry.referenceCode,
      inquiryType: inquiry.inquiryType,
      fullName: inquiry.fullName,
      businessEmail: inquiry.businessEmail,
      organization: inquiry.organization,
      practiceSlug: inquiry.practiceSlug,
      urgency: inquiry.urgency,
      messageBrief: inquiry.messageBrief,
    });

    return NextResponse.json(
      {
        ok: true,
        referenceCode: inquiry.referenceCode,
        createdAt: inquiry.createdAt,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST /api/inquiries error:", error);
    return NextResponse.json(
      { error: "Unable to process inquiry right now." },
      { status: 500 }
    );
  }
}
