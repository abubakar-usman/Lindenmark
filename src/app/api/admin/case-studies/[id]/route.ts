import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdminSession } from "@/auth";
import { caseStudyWriteSchema } from "@/lib/validators";

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const session = await requireAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  const body = await req.json();
  const parsed = caseStudyWriteSchema.partial().safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Validation failed", details: parsed.error.flatten().fieldErrors },
      { status: 400 }
    );
  }

  const d = parsed.data;
  const updated = await prisma.caseStudy.update({
    where: { id },
    data: {
      ...(d.title !== undefined ? { title: d.title } : {}),
      ...(d.slug !== undefined ? { slug: d.slug } : {}),
      ...(d.sector !== undefined ? { sector: d.sector } : {}),
      ...(d.practiceSlug !== undefined ? { practiceSlug: d.practiceSlug } : {}),
      ...(d.confidentialFlag !== undefined
        ? { confidentialFlag: d.confidentialFlag }
        : {}),
      ...(d.challenge !== undefined ? { challenge: d.challenge } : {}),
      ...(d.intervention !== undefined ? { intervention: d.intervention } : {}),
      ...(d.metrics !== undefined ? { metricsJson: JSON.stringify(d.metrics) } : {}),
      ...(d.status !== undefined ? { status: d.status } : {}),
    },
  });

  return NextResponse.json(updated);
}

export async function DELETE(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const session = await requireAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  await prisma.caseStudy.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}
