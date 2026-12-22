import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { EsgReadinessCalculator } from "@/components/tools/EsgReadinessCalculator";

export const metadata: Metadata = {
  title: "ESG & IFRS S1/S2 Readiness Self-Check",
  description:
    "12-question maturity check across Board Governance, Strategy & Climate Risk, Metrics & Scope 1–3 Data, and Assurance & Green Capital.",
};

export default function EsgReadinessPage() {
  return (
    <div className="pt-20">
      <section className="bg-[#0D1B2A] text-[#F8F7F4] py-12 border-b border-[#A9844F]/25">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-3">
          <Breadcrumbs
            items={[
              { label: "Diagnostic Tools", href: "/tools" },
              { label: "ESG & IFRS S1/S2 Self-Check" },
            ]}
          />
          <h1 className="text-3xl sm:text-4xl font-serif">
            ESG &amp; IFRS S1/S2 Readiness Self-Check
          </h1>
          <p className="max-w-2xl text-sm sm:text-base text-[#EFECE6]/85">
            Benchmark organizational readiness across 4 ISSB governance and climate-capital
            pillars.
          </p>
        </div>
      </section>

      <section className="bg-[#F8F7F4] py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <EsgReadinessCalculator />
        </div>
      </section>
    </div>
  );
}
