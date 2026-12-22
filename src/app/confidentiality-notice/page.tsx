import type { Metadata } from "next";
import { BRAND_CONFIG } from "@/config/brand";
import { LegalShell } from "@/components/legal/LegalShell";

export const metadata: Metadata = {
  title: "Confidentiality & NDA Notice",
  description: `Pre-engagement confidentiality and mutual NDA guidance for ${BRAND_CONFIG.name}.`,
};

export default function ConfidentialityNoticePage() {
  return (
    <LegalShell
      title="Confidentiality & NDA Notice"
      subtitle="Pre-engagement deal-room and RFP intake protocols."
    >
      <div className="space-y-2">
        <h2 className="text-xl font-serif text-[#0D1B2A]">
          1. No Automatic Advisor-Client Relationship
        </h2>
        <p>
          Submitting a contact form, diagnostic snapshot, or RFP attachment via{" "}
          {BRAND_CONFIG.domain} does not create a formal advisor-client, fiduciary, or legal
          relationship with {BRAND_CONFIG.legal.entityName} or {BRAND_CONFIG.founder.name}. A
          formal engagement commences only after conflict checks and execution of a written
          engagement letter.
        </p>
      </div>

      <div className="space-y-2">
        <h2 className="text-xl font-serif text-[#0D1B2A]">
          2. Mutual NDA Before Sensitive Deal Rooms
        </h2>
        <p>
          While our RFP intake stores uploads outside public directories under strict access
          controls, we recommend executing a Mutual Non-Disclosure Agreement (NDA) prior to
          transmitting unredacted statutory audits, customer/supplier contracts, or sensitive
          M&amp;A data rooms.
        </p>
      </div>

      <div className="space-y-2">
        <h2 className="text-xl font-serif text-[#0D1B2A]">
          3. Protection of Legacy &amp; Confidential Mandates
        </h2>
        <p>
          Where Founding Principal credentials reference confidential employers or private
          advisory engagements, identities and proprietary metrics remain strictly anonymized
          in compliance with continuing confidentiality obligations.
        </p>
      </div>
    </LegalShell>
  );
}
