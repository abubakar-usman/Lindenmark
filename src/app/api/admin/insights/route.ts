import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdminSession } from "@/auth";
import { insightWriteSchema } from "@/lib/validators";

export async function GET() {
  const session = await requireAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const items = await prisma.insightPost.findMany({
    orderBy: [{ updatedAt: "desc" }],
  });
  return NextResponse.json({ items });
}

export async function POST(req: NextRequest) {
  const session = await requireAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  const parsed = insightWriteSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Validation failed", details: parsed.error.flatten().fieldErrors },
      { status: 400 }
    );
  }

  const d = parsed.data;
  const created = await prisma.insightPost.create({
    data: {
      title: d.title,
      slug: d.slug,
      excerpt: d.excerpt,
      contentMd: d.contentMd,
      category: d.category,
      practiceSlug: d.practiceSlug || null,
      coverImage: d.coverImage,
      readTimeMin: d.readTimeMin,
      trendingRank: d.trendingRank ?? null,
      status: d.status,
      authorName: d.authorName,
      publishedAt: d.status === "PUBLISHED" ? new Date() : null,
    },
  });

  return NextResponse.json(created, { status: 201 });
}
