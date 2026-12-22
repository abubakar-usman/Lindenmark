import type { Metadata } from "next";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { SafeImage } from "@/components/media/SafeImage";
import { ArrowRight } from "lucide-react";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Advisory Practices",
  description:
    "Six integrated advisory practices spanning CFO transformation, corporate turnaround, M&A diligence, climate finance, PPP structuring, and governance.",
};

export default async function PracticesIndexPage() {
  const practices = await prisma.practiceArea.findMany({
    orderBy: { orderIndex: "asc" },
  });

  return (
    <div className="pt-20">
      <section className="bg-[#0D1B2A] text-[#F8F7F4] py-16 border-b border-[#A9844F]/25">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-4">
          <Breadcrumbs items={[{ label: "Practices" }]} />
          <h1 className="text-4xl sm:text-5xl font-serif">
            Advisory Practice Pillars
          </h1>
          <p className="max-w-2xl text-base text-[#EFECE6]/85">
            Six specialized capabilities pairing Big Four financial assurance and C-suite
            operational turnaround with public-sector PPP and climate-finance execution.
          </p>
        </div>
      </section>

      <section className="bg-[#F8F7F4] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {practices.map((p) => (
            <Link
              key={p.id}
              href={`/practices/${p.slug}`}
              className="group rounded-2xl border border-[#0D1B2A]/12 bg-[#FFFFFF] overflow-hidden shadow-sm hover:border-[#A9844F] hover:shadow-lg transition-all flex flex-col"
            >
              <div className="relative h-48 w-full bg-[#0D1B2A]">
                <SafeImage
                  src={p.heroImage}
                  alt={p.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D1B2A]/85 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-4 rounded bg-[#0D1B2A]/90 border border-[#A9844F]/40 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#A9844F]">
                  {p.credentialAnchor}
                </span>
              </div>
              <div className="flex-1 p-6 flex flex-col justify-between space-y-4">
                <div>
                  <h2 className="text-2xl font-serif text-[#0D1B2A] group-hover:text-[#1B4D4E]">
                    {p.title}
                  </h2>
                  <p className="mt-2 text-sm text-[#4A5565] leading-relaxed">
                    {p.summary}
                  </p>
                </div>
                <div className="pt-3 border-t border-[#0D1B2A]/10 flex items-center justify-between text-xs font-semibold text-[#1B4D4E]">
                  <span>View Deliverables &amp; FAQs</span>
                  <ArrowRight className="h-4 w-4 text-[#A9844F]" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
