import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { AmbientVideo } from "@/components/media/AmbientVideo";
import { ArrowUpRight, CheckCircle2, Leaf } from "lucide-react";

export const metadata: Metadata = {
  title: "ESG, Sustainability & Climate Finance",
  description:
    "IFRS S1/S2 sustainability disclosures, net-zero transition roadmaps, and blended climate capital advisory led by Frankfurt School Climate Finance specialist.",
};

const PILLARS = [
  {
    title: "ISSB / IFRS S1 & S2 Disclosure Architecture",
    desc: "Board-level governance, climate-risk materiality mapping, and ERP-tied Scope 1, 2 & priority Scope 3 reporting pipelines.",
  },
  {
    title: "Blended & Green Capital Structuring",
    desc: "Preparing bankable decarbonization CAPEX packages for green bonds, sustainability-linked credit facilities, and DFI concessional lines.",
  },
  {
    title: "Industrial & Export Decarbonization Roadmaps",
    desc: "Practical energy-transition economics (captive solar, efficiency retrofits, supply-chain traceability) for manufacturing and textile exporters.",
  },
  {
    title: "ESG Due Diligence & Assurance Readiness",
    desc: "Pre-deal climate liability screening for M&A buyers and internal-control readiness ahead of external limited assurance.",
  },
];

export default function EsgClimatePage() {
  return (
    <div className="pt-20">
      <section className="relative bg-[#0D1B2A] text-[#F8F7F4] py-20 overflow-hidden border-b border-[#A9844F]/25">
        <AmbientVideo
          mp4Src="/video/esg-energy.mp4"
          webmSrc="/video/esg-energy.webm"
          posterSrc="/video/esg-energy-poster.webp"
          alt="Renewable energy infrastructure"
          className="absolute inset-0 h-full w-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0D1B2A] via-[#0D1B2A]/90 to-[#0D1B2A]/65" />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-5">
          <Breadcrumbs items={[{ label: "ESG & Climate Finance" }]} />
          <div className="inline-flex items-center gap-2 rounded-full border border-[#A9844F]/50 bg-[#16263A]/85 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-widest text-[#A9844F]">
            <Leaf className="h-3.5 w-3.5" />
            <span>Frankfurt School (Grade A) · EDHEC Climate Finance</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-serif max-w-3xl leading-tight">
            Turning Sustainability Standards into Bankable Capital Advantage
          </h1>
          <p className="max-w-2xl text-base sm:text-lg text-[#EFECE6]/85 leading-relaxed">
            Bridging ISSB (IFRS S1/S2) governance, industrial decarbonization economics, and
            international green finance for corporates, exporters, and infrastructure sponsors.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              href="/tools/esg-readiness-check"
              className="inline-flex items-center gap-2 rounded-lg bg-[#A9844F] px-5 py-3 text-sm font-semibold text-[#0D1B2A] hover:bg-[#bfa06e]"
            >
              Run 12-Point ESG Readiness Self-Check
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <Link
              href="/contact?tab=rfp&practice=esg-climate-finance"
              className="inline-flex items-center gap-2 rounded-lg border border-white/25 px-5 py-3 text-sm font-semibold text-white hover:border-[#A9844F]"
            >
              Request ESG Mandate
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-[#F8F7F4] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid gap-6 md:grid-cols-2">
          {PILLARS.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-[#0D1B2A]/12 bg-[#FFFFFF] p-7 space-y-3 shadow-sm"
            >
              <CheckCircle2 className="h-5 w-5 text-[#1B4D4E]" />
              <h2 className="text-2xl font-serif text-[#0D1B2A]">{item.title}</h2>
              <p className="text-sm leading-relaxed text-[#4A5565]">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
