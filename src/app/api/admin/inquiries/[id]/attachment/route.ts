import { NextRequest, NextResponse } from "next/server";
import path from "path";
import { readFile } from "fs/promises";
import { prisma } from "@/lib/prisma";
import { requireAdminSession } from "@/auth";

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const session = await requireAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  const inquiry = await prisma.inquiry.findUnique({ where: { id } });

  if (!inquiry || !inquiry.attachmentPath) {
    return NextResponse.json({ error: "Attachment not found" }, { status: 404 });
  }

  const safeName = path.basename(inquiry.attachmentPath);
  const fullPath = path.join(process.cwd(), "storage", "rfp-uploads", safeName);

  try {
    const buffer = await readFile(fullPath);
    const downloadName = (inquiry.attachmentName || safeName).replace(/["\r\n]/g, "");
    return new NextResponse(buffer, {
      status: 200,
      headers: {
        "Content-Type": inquiry.attachmentMime || "application/octet-stream",
        "Content-Disposition": `attachment; filename="${downloadName}"`,
        "X-Content-Type-Options": "nosniff",
        "Cache-Control": "private, no-store",
      },
    });
  } catch {
    return NextResponse.json({ error: "Stored file missing" }, { status: 404 });
  }
}
