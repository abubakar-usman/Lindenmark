import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { DiagnosticsPromo } from "@/components/home/DiagnosticsPromo";
import { DIAGNOSTIC_DISCLAIMER } from "@/lib/diagnostics";

export const metadata: Metadata = {
  title: "Executive Diagnostic Tools",
  description:
    "Interactive advisory calculators for Cash Runway & Working Capital, IFRS S1/S2 ESG Readiness, and PPP Project Bankability.",
};

export default function ToolsHubPage() {
  return (
    <div className="pt-20">
      <section className="bg-[#0D1B2A] text-[#F8F7F4] py-16 border-b border-[#A9844F]/25">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-4">
          <Breadcrumbs items={[{ label: "Diagnostic Tools" }]} />
          <h1 className="text-4xl sm:text-5xl font-serif">
            Interactive Executive Diagnostics
          </h1>
          <p className="max-w-2xl text-base text-[#EFECE6]/85">
            Quantitative pre-screens built on Lindenmark&apos;s turnaround, ISSB climate
            finance, and PPP bankability methodologies. Run an instant check and carry your
            summary directly into a confidential mandate brief.
          </p>
        </div>
      </section>

      <section className="bg-[#F8F7F4] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <DiagnosticsPromo />
          <p className="rounded-xl border border-[#0D1B2A]/12 bg-[#EFECE6] px-5 py-3.5 text-xs text-[#4A5565]">
            <strong>Notice:</strong> {DIAGNOSTIC_DISCLAIMER}
          </p>
        </div>
      </section>
    </div>
  );
}
