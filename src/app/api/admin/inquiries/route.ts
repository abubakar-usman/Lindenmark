import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdminSession } from "@/auth";

export async function GET(req: NextRequest) {
  const session = await requireAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  const status = searchParams.get("status")?.trim();
  const type = searchParams.get("type")?.trim();
  const q = searchParams.get("q")?.trim();

  const where = {
    ...(status && status !== "ALL" ? { status } : {}),
    ...(type && type !== "ALL" ? { inquiryType: type } : {}),
    ...(q
      ? {
          OR: [
            { referenceCode: { contains: q } },
            { fullName: { contains: q } },
            { organization: { contains: q } },
            { businessEmail: { contains: q } },
          ],
        }
      : {}),
  };

  const inquiries = await prisma.inquiry.findMany({
    where,
    orderBy: { createdAt: "desc" },
    take: 200,
  });

  return NextResponse.json({ items: inquiries });
}
