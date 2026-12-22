import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdminSession } from "@/auth";
import { buildCsv } from "@/lib/csv";

export async function GET() {
  const session = await requireAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const inquiries = await prisma.inquiry.findMany({
    orderBy: { createdAt: "desc" },
  });

  const csv = buildCsv(
    [
      "Reference Code",
      "Type",
      "Status",
      "Full Name",
      "Business Email",
      "Phone",
      "Organization",
      "Role Title",
      "Country / Region",
      "Practice",
      "Urgency",
      "Attachment",
      "Privacy Consent",
      "Marketing Opt-In",
      "Created At",
      "Message Brief",
      "Internal Notes",
    ],
    inquiries.map((i) => [
      i.referenceCode,
      i.inquiryType,
      i.status,
      i.fullName,
      i.businessEmail,
      i.phone ?? "",
      i.organization,
      i.roleTitle ?? "",
      i.countryRegion,
      i.practiceSlug ?? "",
      i.urgency,
      i.attachmentName ?? "",
      i.privacyConsent ? "YES" : "NO",
      i.marketingOptIn ? "YES" : "NO",
      i.createdAt.toISOString(),
      i.messageBrief,
      i.internalNotes ?? "",
    ])
  );

  return new NextResponse(csv, {
    status: 200,
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="lindenmark-inquiries-${new Date().toISOString().slice(0, 10)}.csv"`,
      "Cache-Control": "private, no-store",
    },
  });
}
