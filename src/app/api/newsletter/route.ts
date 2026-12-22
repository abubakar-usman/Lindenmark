import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { newsletterSchema } from "@/lib/validators";
import { checkRateLimit } from "@/lib/rate-limit";

export async function POST(req: NextRequest) {
  try {
    const ip =
      req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
    const rate = checkRateLimit(`newsletter:${ip}`, 10, 15 * 60 * 1000);
    if (!rate.allowed) {
      return NextResponse.json(
        { error: "Rate limit exceeded. Please try again later." },
        { status: 429 }
      );
    }

    const body = await req.json();
    if (body?.websiteHoneypot) {
      return NextResponse.json({ error: "Invalid request" }, { status: 400 });
    }

    const parsed = newsletterSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    const email = parsed.data.email.toLowerCase();
    const subscriber = await prisma.newsletterSubscriber.upsert({
      where: { email },
      update: {
        fullName: parsed.data.fullName || undefined,
        active: true,
      },
      create: {
        email,
        fullName: parsed.data.fullName || null,
        source: parsed.data.source || "homepage",
        active: true,
      },
    });

    return NextResponse.json(
      { ok: true, id: subscriber.id, email: subscriber.email },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST /api/newsletter error:", error);
    return NextResponse.json(
      { error: "Subscription failed. Please retry." },
      { status: 500 }
    );
  }
}
