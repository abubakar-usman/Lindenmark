import type { Metadata } from "next";
import Link from "next/link";
import { BRAND_CONFIG } from "@/config/brand";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { SafeImage } from "@/components/media/SafeImage";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "About Lindenmark Advisory Group",
  description:
    "Original independent advisory group uniting Big Four assurance, Group CFO/COO turnaround execution, PPP regulatory leadership, and climate finance.",
};

const DIFFERENTIATORS = [
  {
    num: "01",
    title: "Dual CFO + COO Command",
    body: "Unlike pure advisory boutiques that stop at spreadsheets, our leadership has held simultaneous Group CFO, COO, and Head of Supply Chain accountability across capital-intensive FMCG and manufacturing enterprises.",
  },
  {
    num: "02",
    title: "Big Four + Apex Regulator DNA",
    body: "Experience spanning Ernst & Young Audit & Assurance, the Securities and Exchange Commission of Pakistan (SECP), and four years as Director General of the Public Private Partnership Authority (P4A).",
  },
  {
    num: "03",
    title: "Legal, Forensic & Control Rigor",
    body: "Combining an LL.B., FCMA fellowship, ACFE fraud examination credentials, and ICA Trade-Based Financial Crime training to safeguard boardrooms against regulatory and fiduciary risk.",
  },
  {
    num: "04",
    title: "International Climate Finance Depth",
    body: "Frankfurt School Certified Expert in Climate Finance, ESG & Sustainability (Grade A) and EDHEC climate economics—linking net-zero strategy directly to lower-cost green capital.",
  },
];

export default function AboutPage() {
  return (
    <div className="pt-20">
      <section className="relative bg-[#0D1B2A] text-[#F8F7F4] py-20 overflow-hidden border-b border-[#A9844F]/25">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid gap-10 lg:grid-cols-12 items-center">
          <div className="lg:col-span-7 space-y-4">
            <Breadcrumbs items={[{ label: "About Firm" }]} />
            <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.22em] text-[#A9844F]">
              Philosophy &amp; Institutional Positioning
            </span>
            <h1 className="text-4xl sm:text-5xl font-serif leading-tight">
              Boutique Research Authority Meets Turnaround Execution
            </h1>
            <p className="text-base sm:text-lg text-[#EFECE6]/85 leading-relaxed">
              {BRAND_CONFIG.name} was founded by {BRAND_CONFIG.founder.name} as an independent
              advisory platform built for boards, sponsors, and public authorities navigating
              complex financial, operational, regulatory, and climate-transition inflections.
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="relative h-72 rounded-2xl overflow-hidden border border-[#A9844F]/30 shadow-2xl">
              <SafeImage
                src="/heroes/about-boardroom.webp"
                alt="Minimalist executive boardroom"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F8F7F4] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-2xl space-y-2">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#1B4D4E]">
              Four-Way Differentiator
            </span>
            <h2 className="text-3xl font-serif text-[#0D1B2A]">
              Why Boards &amp; Capital Sponsors Retain Lindenmark
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {DIFFERENTIATORS.map((d) => (
              <div
                key={d.num}
                className="rounded-2xl border border-[#0D1B2A]/12 bg-[#FFFFFF] p-7 space-y-3 shadow-sm"
              >
                <span className="font-serif text-3xl text-[#A9844F] tabular-nums">
                  {d.num}
                </span>
                <h3 className="text-2xl font-serif text-[#0D1B2A]">{d.title}</h3>
                <p className="text-sm leading-relaxed text-[#4A5565]">{d.body}</p>
              </div>
            ))}
          </div>

          <div className="pt-4 flex flex-wrap gap-4">
            <Link
              href="/leadership"
              className="inline-flex items-center gap-2 rounded-lg bg-[#0D1B2A] px-5 py-3 text-sm font-semibold text-[#F8F7F4] hover:bg-[#1B4D4E]"
            >
              View Founding Principal Vault <ArrowRight className="h-4 w-4 text-[#A9844F]" />
            </Link>
            <Link
              href="/contact?tab=rfp"
              className="inline-flex items-center gap-2 rounded-lg border border-[#0D1B2A]/20 bg-[#FFFFFF] px-5 py-3 text-sm font-semibold text-[#0D1B2A] hover:border-[#A9844F]"
            >
              Contact Advisory Desk
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
