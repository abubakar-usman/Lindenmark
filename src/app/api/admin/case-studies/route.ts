import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdminSession } from "@/auth";
import { caseStudyWriteSchema } from "@/lib/validators";

export async function GET() {
  const session = await requireAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const items = await prisma.caseStudy.findMany({
    orderBy: { updatedAt: "desc" },
  });
  return NextResponse.json({ items });
}

export async function POST(req: NextRequest) {
  const session = await requireAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  const parsed = caseStudyWriteSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Validation failed", details: parsed.error.flatten().fieldErrors },
      { status: 400 }
    );
  }

  const d = parsed.data;
  const created = await prisma.caseStudy.create({
    data: {
      title: d.title,
      slug: d.slug,
      sector: d.sector,
      practiceSlug: d.practiceSlug,
      confidentialFlag: d.confidentialFlag,
      challenge: d.challenge,
      intervention: d.intervention,
      metricsJson: JSON.stringify(d.metrics),
      status: d.status,
    },
  });

  return NextResponse.json(created, { status: 201 });
}
