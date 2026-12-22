import type { Metadata } from "next";
import { BRAND_CONFIG } from "@/config/brand";
import { DIAGNOSTIC_DISCLAIMER } from "@/lib/diagnostics";
import { LegalShell } from "@/components/legal/LegalShell";

export const metadata: Metadata = {
  title: "Advisory & Diagnostic Disclaimer",
  description:
    "Informational status of insights briefings and interactive financial, ESG, and PPP diagnostic calculators.",
};

export default function DisclaimerPage() {
  return (
    <LegalShell
      title="Advisory & Diagnostic Disclaimer"
      subtitle="Important boundary notice for executive briefings and interactive calculators."
    >
      <div className="space-y-2">
        <h2 className="text-xl font-serif text-[#0D1B2A]">1. Informational Purpose Only</h2>
        <p>
          All briefings, playbooks, and diagnostic calculators published by{" "}
          {BRAND_CONFIG.name} are provided for general executive education and preliminary
          scoping only.
        </p>
      </div>

      <div className="space-y-2">
        <h2 className="text-xl font-serif text-[#0D1B2A]">2. Diagnostic Calculators</h2>
        <p className="rounded-lg bg-[#EFECE6] p-4 font-medium text-[#0D1B2A]">
          {DIAGNOSTIC_DISCLAIMER}
        </p>
      </div>

      <div className="space-y-2">
        <h2 className="text-xl font-serif text-[#0D1B2A]">
          3. No Statutory Audit or Legal Representation
        </h2>
        <p>
          Nothing on this website constitutes a statutory financial audit opinion, regulated
          investment solicitation, or formal legal opinion. Organizations should obtain
          tailored written advice under a signed mandate prior to executing material financial,
          restructuring, or concession commitments.
        </p>
      </div>
    </LegalShell>
  );
}
