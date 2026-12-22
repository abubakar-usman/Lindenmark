import { prisma } from "@/lib/prisma";
import { CaseStudiesManager } from "@/components/admin/CaseStudiesManager";

export const dynamic = "force-dynamic";

export default async function AdminCaseStudiesPage() {
  const items = await prisma.caseStudy.findMany({
    orderBy: { updatedAt: "desc" },
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-serif text-[#0D1B2A]">
          Case Studies &amp; Cleared Credentials
        </h1>
        <p className="text-sm text-[#4A5565]">
          Manage anonymized or client-cleared engagement summaries.
        </p>
      </div>
      <CaseStudiesManager initialItems={items} />
    </div>
  );
}
