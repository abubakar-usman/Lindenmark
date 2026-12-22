import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdminSession } from "@/auth";
import { buildCsv } from "@/lib/csv";

export async function GET() {
  const session = await requireAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const subs = await prisma.newsletterSubscriber.findMany({
    orderBy: { createdAt: "desc" },
  });

  const csv = buildCsv(
    ["Email", "Full Name", "Source", "Active", "Subscribed At"],
    subs.map((s) => [
      s.email,
      s.fullName ?? "",
      s.source,
      s.active ? "YES" : "NO",
      s.createdAt.toISOString(),
    ])
  );

  return new NextResponse(csv, {
    status: 200,
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="lindenmark-subscribers-${new Date().toISOString().slice(0, 10)}.csv"`,
      "Cache-Control": "private, no-store",
    },
  });
}
