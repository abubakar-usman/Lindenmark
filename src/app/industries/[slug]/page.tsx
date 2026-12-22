import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { safeJsonParse } from "@/lib/utils";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { SafeImage } from "@/components/media/SafeImage";
import { AlertTriangle, CheckCircle2, ArrowUpRight } from "lucide-react";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const ind = await prisma.industry.findUnique({ where: { slug } });
  if (!ind) return { title: "Sector Not Found" };
  return { title: ind.title, description: ind.summary };
}

export default async function IndustryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const ind = await prisma.industry.findUnique({ where: { slug } });
  if (!ind) notFound();

  const challenges = safeJsonParse<string[]>(ind.challengesJson, []);
  const solutions = safeJsonParse<string[]>(ind.solutionsJson, []);
  const practiceSlugs = safeJsonParse<string[]>(ind.practiceSlugsJson, []);

  const linkedPractices = await prisma.practiceArea.findMany({
    where: { slug: { in: practiceSlugs } },
  });

  return (
    <div className="pt-20">
      <section className="bg-[#0D1B2A] text-[#F8F7F4] py-16 border-b border-[#A9844F]/25">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid gap-10 lg:grid-cols-12 items-center">
          <div className="lg:col-span-7 space-y-4">
            <Breadcrumbs
              items={[
                { label: "Industries", href: "/industries" },
                { label: ind.shortTitle },
              ]}
            />
            <h1 className="text-3xl sm:text-5xl font-serif leading-tight">{ind.title}</h1>
            <p className="text-base sm:text-lg text-[#EFECE6]/85 leading-relaxed">
              {ind.summary}
            </p>
            <Link
              href={`/contact?tab=rfp&practice=${practiceSlugs[0] || "cfo-financial-advisory"}`}
              className="inline-flex items-center gap-2 rounded-lg bg-[#A9844F] px-5 py-3 text-sm font-semibold text-[#0D1B2A] hover:bg-[#bfa06e]"
            >
              Discuss Sector Mandate
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="lg:col-span-5">
            <div className="relative h-72 rounded-2xl overflow-hidden border border-[#A9844F]/30">
              <SafeImage
                src={ind.heroImage}
                alt={ind.title}
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F8F7F4] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid gap-8 md:grid-cols-2">
          <div className="rounded-2xl border border-[#0D1B2A]/12 bg-[#FFFFFF] p-7 space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#A9844F]">
              <AlertTriangle className="h-4 w-4" />
              <span>Typical Sector Pressures</span>
            </div>
            <ul className="space-y-3 text-sm text-[#121821]">
              {challenges.map((c) => (
                <li key={c} className="border-l-2 border-[#A9844F] pl-3.5 py-0.5">
                  {c}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-[#0D1B2A]/12 bg-[#FFFFFF] p-7 space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#1B4D4E]">
              <CheckCircle2 className="h-4 w-4" />
              <span>Lindenmark Execution Approach</span>
            </div>
            <ul className="space-y-3 text-sm text-[#121821]">
              {solutions.map((s) => (
                <li key={s} className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-[#1B4D4E] shrink-0 mt-0.5" />
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {linkedPractices.length > 0 && (
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-12 space-y-4">
            <h2 className="text-2xl font-serif text-[#0D1B2A]">
              Applicable Practice Pillars
            </h2>
            <div className="grid gap-4 sm:grid-cols-3">
              {linkedPractices.map((p) => (
                <Link
                  key={p.id}
                  href={`/practices/${p.slug}`}
                  className="rounded-xl border border-[#0D1B2A]/12 bg-[#FFFFFF] p-5 hover:border-[#A9844F] transition-colors"
                >
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#A9844F]">
                    {p.credentialAnchor}
                  </p>
                  <h3 className="mt-1 text-lg font-serif text-[#0D1B2A]">{p.title}</h3>
                </Link>
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
