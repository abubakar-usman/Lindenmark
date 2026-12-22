import type { Metadata } from "next";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { SafeImage } from "@/components/media/SafeImage";
import { ArrowRight } from "lucide-react";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Industries & Sectors",
  description:
    "Nine priority industry verticals spanning FMCG, manufacturing, textiles, public-sector regulators, PPP infrastructure, and energy transition.",
};

export default async function IndustriesIndexPage() {
  const industries = await prisma.industry.findMany({
    orderBy: { orderIndex: "asc" },
  });

  return (
    <div className="pt-20">
      <section className="bg-[#0D1B2A] text-[#F8F7F4] py-16 border-b border-[#A9844F]/25">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-4">
          <Breadcrumbs items={[{ label: "Industries" }]} />
          <h1 className="text-4xl sm:text-5xl font-serif">
            Nine Priority Industry Verticals
          </h1>
          <p className="max-w-2xl text-base text-[#EFECE6]/85">
            Hands-on operational, costing, regulatory, and climate-finance advisory tailored to
            capital-intensive enterprises, listed groups, and sovereign authorities.
          </p>
        </div>
      </section>

      <section className="bg-[#F8F7F4] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {industries.map((ind) => (
            <Link
              key={ind.id}
              href={`/industries/${ind.slug}`}
              className="group rounded-2xl border border-[#0D1B2A]/12 bg-[#FFFFFF] overflow-hidden shadow-sm hover:border-[#A9844F] hover:shadow-md transition-all flex flex-col"
            >
              <div className="relative h-44 w-full bg-[#0D1B2A]">
                <SafeImage
                  src={ind.heroImage}
                  alt={ind.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="flex-1 p-6 flex flex-col justify-between space-y-4">
                <div>
                  <h2 className="text-xl font-serif text-[#0D1B2A] group-hover:text-[#1B4D4E]">
                    {ind.title}
                  </h2>
                  <p className="mt-2 text-sm text-[#4A5565] leading-relaxed">
                    {ind.summary}
                  </p>
                </div>
                <div className="pt-3 border-t border-[#0D1B2A]/10 flex items-center justify-between text-xs font-semibold text-[#1B4D4E]">
                  <span>Sector Briefing &amp; Solutions</span>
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
