import { prisma } from "@/lib/prisma";
import { InsightsManager } from "@/components/admin/InsightsManager";

export const dynamic = "force-dynamic";

export default async function AdminInsightsPage() {
  const posts = await prisma.insightPost.findMany({
    orderBy: { updatedAt: "desc" },
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-serif text-[#0D1B2A]">
          Insights Knowledge Base CMS
        </h1>
        <p className="text-sm text-[#4A5565]">
          Author technical briefings in Markdown, assign Trending 01–04 homepage slots, and
          toggle Draft/Published status.
        </p>
      </div>
      <InsightsManager initialItems={posts} />
    </div>
  );
}
