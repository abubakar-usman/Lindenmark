import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { BRAND_CONFIG } from "@/config/brand";
import { safeJsonParse, formatDate } from "@/lib/utils";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { FaqAccordion, type FaqItem } from "@/components/ui/FaqAccordion";
import { SafeImage } from "@/components/media/SafeImage";
import { CheckCircle2, ArrowUpRight, Sparkles } from "lucide-react";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const practice = await prisma.practiceArea.findUnique({ where: { slug } });
  if (!practice) return { title: "Practice Not Found" };
  return {
    title: practice.title,
    description: practice.subtitle,
  };
}

export default async function PracticeDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const practice = await prisma.practiceArea.findUnique({ where: { slug } });
  if (!practice) notFound();

  const relatedInsights = await prisma.insightPost.findMany({
    where: { status: "PUBLISHED", practiceSlug: slug },
    orderBy: { publishedAt: "desc" },
    take: 3,
  });

  const deliverables = safeJsonParse<string[]>(practice.deliverablesJson, []);
  const outcomes = safeJsonParse<string[]>(practice.outcomesJson, []);
  const faqs = safeJsonParse<FaqItem[]>(practice.faqsJson, []);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: practice.title,
    description: practice.summary,
    provider: {
      "@type": "Organization",
      name: BRAND_CONFIG.name,
      url: BRAND_CONFIG.siteUrl,
    },
  };

  return (
    <div className="pt-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero */}
      <section className="relative bg-[#0D1B2A] text-[#F8F7F4] py-16 overflow-hidden border-b border-[#A9844F]/25">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid gap-10 lg:grid-cols-12 items-center">
          <div className="lg:col-span-7 space-y-4">
            <Breadcrumbs
              items={[
                { label: "Practices", href: "/practices" },
                { label: practice.shortTitle },
              ]}
            />
            <span className="inline-block rounded-full border border-[#A9844F]/50 bg-[#16263A] px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-[#A9844F]">
              {practice.credentialAnchor}
            </span>
            <h1 className="text-3xl sm:text-5xl font-serif leading-tight">
              {practice.title}
            </h1>
            <p className="text-base sm:text-lg text-[#EFECE6]/85 leading-relaxed">
              {practice.summary}
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                href={`/contact?tab=rfp&practice=${practice.slug}`}
                className="inline-flex items-center gap-2 rounded-lg bg-[#A9844F] px-5 py-3 text-sm font-semibold text-[#0D1B2A] hover:bg-[#bfa06e]"
              >
                Request {practice.shortTitle} Mandate
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link
                href="/tools"
                className="inline-flex items-center gap-2 rounded-lg border border-white/25 px-5 py-3 text-sm font-semibold text-white hover:border-[#A9844F]"
              >
                Run Diagnostic Tool
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative h-72 sm:h-80 rounded-2xl overflow-hidden border border-[#A9844F]/30 shadow-2xl">
              <SafeImage
                src={practice.heroImage}
                alt={practice.title}
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Deliverables & Outcomes */}
      <section className="bg-[#F8F7F4] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7 rounded-2xl border border-[#0D1B2A]/12 bg-[#FFFFFF] p-7 space-y-5 shadow-sm">
            <h2 className="text-2xl sm:text-3xl font-serif text-[#0D1B2A]">
              Core Mandate Deliverables
            </h2>
            <ul className="space-y-3">
              {deliverables.map((d) => (
                <li key={d} className="flex items-start gap-3 text-sm sm:text-base text-[#121821]">
                  <CheckCircle2 className="h-5 w-5 text-[#1B4D4E] shrink-0 mt-0.5" />
                  <span>{d}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5 rounded-2xl bg-[#16263A] text-[#F8F7F4] p-7 space-y-5 border border-[#A9844F]/30">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#A9844F]">
              <Sparkles className="h-4 w-4" />
              <span>Expected Institutional Outcomes</span>
            </div>
            <ul className="space-y-3.5 text-sm text-[#EFECE6]/90">
              {outcomes.map((o) => (
                <li key={o} className="border-l-2 border-[#A9844F] pl-3.5 py-0.5">
                  {o}
                </li>
              ))}
            </ul>
            <div className="pt-4 border-t border-white/15">
              <p className="text-xs text-[#EFECE6]/70">
                Led by {BRAND_CONFIG.founder.name} ({practice.credentialAnchor}).
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      {faqs.length > 0 && (
        <section className="bg-[#EFECE6] py-16 border-y border-[#0D1B2A]/10">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-6">
            <h2 className="text-2xl sm:text-3xl font-serif text-[#0D1B2A]">
              Mandate Governance &amp; Engagement FAQs
            </h2>
            <FaqAccordion items={faqs} />
          </div>
        </section>
      )}

      {/* Related Insights */}
      {relatedInsights.length > 0 && (
        <section className="bg-[#F8F7F4] py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
            <h2 className="text-2xl font-serif text-[#0D1B2A]">
              Related Technical Briefings
            </h2>
            <div className="grid gap-6 md:grid-cols-3">
              {relatedInsights.map((post) => (
                <Link
                  key={post.id}
                  href={`/insights/${post.slug}`}
                  className="rounded-xl border border-[#0D1B2A]/12 bg-[#FFFFFF] p-5 hover:border-[#A9844F] transition-colors space-y-2"
                >
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#1B4D4E]">
                    {post.category}
                  </span>
                  <h3 className="text-lg font-serif text-[#0D1B2A]">{post.title}</h3>
                  <p className="text-xs text-[#4A5565]">{formatDate(post.publishedAt)}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
