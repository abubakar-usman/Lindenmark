import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { InsightsBrowser } from "@/components/insights/InsightsBrowser";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Insights & Executive Briefings",
  description:
    "Technical briefings on cash turnaround, IFRS S1/S2 climate finance, PPP bankability, M&A diligence, and board governance.",
};

export default async function InsightsArchivePage() {
  const [items, total] = await Promise.all([
    prisma.insightPost.findMany({
      where: { status: "PUBLISHED" },
      orderBy: [{ publishedAt: "desc" }, { createdAt: "desc" }],
      take: 6,
      select: {
        id: true,
        slug: true,
        title: true,
        excerpt: true,
        category: true,
        practiceSlug: true,
        coverImage: true,
        readTimeMin: true,
        authorName: true,
        publishedAt: true,
      },
    }),
    prisma.insightPost.count({ where: { status: "PUBLISHED" } }),
  ]);

  return (
    <div className="pt-20">
      <section className="bg-[#0D1B2A] text-[#F8F7F4] py-16 border-b border-[#A9844F]/25">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-4">
          <Breadcrumbs items={[{ label: "Insights" }]} />
          <h1 className="text-4xl sm:text-5xl font-serif">
            Knowledge Base &amp; Executive Briefings
          </h1>
          <p className="max-w-2xl text-base text-[#EFECE6]/85">
            Practical technical notes bridging financial governance, operational
            restructuring, PPP regulation, and international climate capital.
          </p>
        </div>
      </section>

      <section className="bg-[#F8F7F4] py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <InsightsBrowser
            initialItems={items}
            initialTotalPages={Math.max(1, Math.ceil(total / 6))}
          />
        </div>
      </section>
    </div>
  );
}
