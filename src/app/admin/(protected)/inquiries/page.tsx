import { prisma } from "@/lib/prisma";
import { InquiriesManager } from "@/components/admin/InquiriesManager";

export const dynamic = "force-dynamic";

export default async function AdminInquiriesPage() {
  const inquiries = await prisma.inquiry.findMany({
    orderBy: { createdAt: "desc" },
  });

  const serialized = inquiries.map((i) => ({
    ...i,
    createdAt: i.createdAt.toISOString(),
  }));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-serif text-[#0D1B2A]">
          Inquiries &amp; Confidential RFP Pipeline
        </h1>
        <p className="text-sm text-[#4A5565]">
          Review mandate submissions, download encrypted attachments, update pipeline stages,
          and export sanitized CSV reports.
        </p>
      </div>
      <InquiriesManager initialItems={serialized} />
    </div>
  );
}
