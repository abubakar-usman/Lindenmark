import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { CashRunwayCalculator } from "@/components/tools/CashRunwayCalculator";

export const metadata: Metadata = {
  title: "Cash Runway & Working Capital Diagnostic",
  description:
    "Calculate Cash Conversion Cycle (CCC = DSO + DIO - DPO), monthly cash burn, and liquidity risk band.",
};

export default function CashRunwayPage() {
  return (
    <div className="pt-20">
      <section className="bg-[#0D1B2A] text-[#F8F7F4] py-12 border-b border-[#A9844F]/25">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-3">
          <Breadcrumbs
            items={[
              { label: "Diagnostic Tools", href: "/tools" },
              { label: "Cash Runway Diagnostic" },
            ]}
          />
          <h1 className="text-3xl sm:text-4xl font-serif">
            Cash Runway &amp; Working Capital Diagnostic
          </h1>
          <p className="max-w-2xl text-sm sm:text-base text-[#EFECE6]/85">
            Evaluate working-capital drag across receivables (DSO), inventory (DIO), and
            payables (DPO) alongside 6-month runway resilience.
          </p>
        </div>
      </section>

      <section className="bg-[#F8F7F4] py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <CashRunwayCalculator />
        </div>
      </section>
    </div>
  );
}
