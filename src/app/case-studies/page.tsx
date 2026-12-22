import type { Metadata } from "next";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { safeJsonParse } from "@/lib/utils";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ShieldCheck, Lock, ArrowUpRight } from "lucide-react";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Case Studies & Mandate Track Record",
  description:
    "Published client-cleared engagement briefs and confidential NDA sector summaries across turnaround, CFO advisory, PPP, and climate finance.",
};

export default async function CaseStudiesPage() {
  const published = await prisma.caseStudy.findMany({
    where: { status: "PUBLISHED" },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="pt-20">
      <section className="bg-[#0D1B2A] text-[#F8F7F4] py-16 border-b border-[#A9844F]/25">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-4">
          <Breadcrumbs items={[{ label: "Case Studies" }]} />
          <h1 className="text-4xl sm:text-5xl font-serif">
            Selected Mandate Track Record
          </h1>
          <p className="max-w-2xl text-base text-[#EFECE6]/85">
            In strict compliance with client confidentiality agreements, engagement briefs are
            published only after explicit written clearance. Anonymized capability briefings
            are available under mutual NDA.
          </p>
        </div>
      </section>

      <section className="bg-[#F8F7F4] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {published.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {published.map((cs) => {
                const metrics = safeJsonParse<string[]>(cs.metricsJson, []);
                return (
                  <article
                    key={cs.id}
                    className="rounded-2xl border border-[#0D1B2A]/12 bg-[#FFFFFF] p-6 space-y-4 shadow-sm"
                  >
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="rounded bg-[#EFECE6] px-2.5 py-1 font-semibold text-[#1B4D4E]">
                        {cs.sector}
                      </span>
                      {cs.confidentialFlag && (
                        <span className="inline-flex items-center gap-1 text-[#A9844F] font-semibold">
                          <Lock className="h-3 w-3" /> Anonymized
                        </span>
                      )}
                    </div>
                    <h2 className="text-xl font-serif text-[#0D1B2A]">{cs.title}</h2>
                    <div className="space-y-2 text-sm text-[#4A5565]">
                      <p>
                        <strong className="text-[#0D1B2A]">Challenge:</strong> {cs.challenge}
                      </p>
                      <p>
                        <strong className="text-[#0D1B2A]">Intervention:</strong>{" "}
                        {cs.intervention}
                      </p>
                    </div>
                    <ul className="pt-3 border-t border-[#0D1B2A]/10 space-y-1.5 text-xs font-medium text-[#1B4D4E]">
                      {metrics.map((m) => (
                        <li key={m}>• {m}</li>
                      ))}
                    </ul>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="rounded-2xl border border-[#A9844F]/40 bg-[#FFFFFF] p-8 sm:p-12 shadow-sm max-w-4xl mx-auto space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#0D1B2A] px-3.5 py-1.5 text-xs font-semibold uppercase tracking-widest text-[#A9844F]">
                <ShieldCheck className="h-4 w-4" />
                <span>Client Confidentiality Policy Active</span>
              </div>
              <h2 className="text-3xl font-serif text-[#0D1B2A]">
                Confidential Mandates Available Under Mutual NDA
              </h2>
              <p className="text-base leading-relaxed text-[#4A5565]">
                In adherence to non-disclosure covenants across confidential FMCG, dairy,
                confectionery, manufacturing, and regulatory mandates, client names and internal
                financial figures are withheld from public display unless formally cleared for
                publication.
              </p>
              <div className="grid gap-3 sm:grid-cols-3 pt-2">
                {[
                  "FMCG & Manufacturing Turnaround",
                  "Public-Sector PPP Regulatory Governance",
                  "IFRS S1/S2 & Climate Capital Structuring",
                ].map((badge) => (
                  <div
                    key={badge}
                    className="rounded-xl border border-[#0D1B2A]/10 bg-[#F8F7F4] p-4 text-xs font-semibold text-[#0D1B2A]"
                  >
                    {badge}
                  </div>
                ))}
              </div>
              <div className="pt-2">
                <Link
                  href="/contact?tab=rfp"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#0D1B2A] px-6 py-3 text-sm font-semibold text-[#F8F7F4] hover:bg-[#1B4D4E]"
                >
                  Request Anonymized Credentials Deck Under NDA
                  <ArrowUpRight className="h-4 w-4 text-[#A9844F]" />
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
