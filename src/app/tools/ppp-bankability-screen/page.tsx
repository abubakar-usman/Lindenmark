import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { PppBankabilityCalculator } from "@/components/tools/PppBankabilityCalculator";

export const metadata: Metadata = {
  title: "PPP Project Bankability Pre-Screen",
  description:
    "Weighted 0–100 public-private partnership feasibility, revenue certainty, risk allocation, and DFI resilience assessment.",
};

export default function PppBankabilityPage() {
  return (
    <div className="pt-20">
      <section className="bg-[#0D1B2A] text-[#F8F7F4] py-12 border-b border-[#A9844F]/25">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-3">
          <Breadcrumbs
            items={[
              { label: "Diagnostic Tools", href: "/tools" },
              { label: "PPP Bankability Pre-Screen" },
            ]}
          />
          <h1 className="text-3xl sm:text-4xl font-serif">
            PPP Project Bankability Pre-Screen
          </h1>
          <p className="max-w-2xl text-sm sm:text-base text-[#EFECE6]/85">
            Assess commercial viability, fiscal risk balance, and tender readiness prior to
            issuing RFQ/RFP documentation.
          </p>
        </div>
      </section>

      <section className="bg-[#F8F7F4] py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <PppBankabilityCalculator />
        </div>
      </section>
    </div>
  );
}
