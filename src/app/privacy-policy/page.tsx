import type { Metadata } from "next";
import { BRAND_CONFIG } from "@/config/brand";
import { LegalShell } from "@/components/legal/LegalShell";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Original data-protection policy aligned with GDPR, UK GDPR, UAE PDPL, and Pakistan PECA principles.",
};

export default function PrivacyPolicyPage() {
  return (
    <LegalShell
      title="Privacy Policy"
      subtitle="Aligned with EU GDPR, UK GDPR, UAE Personal Data Protection Law (PDPL), and Pakistan PECA data-stewardship principles."
    >
      <div className="space-y-2">
        <h2 className="text-xl font-serif text-[#0D1B2A]">1. Data Controller</h2>
        <p>
          {BRAND_CONFIG.legal.entityName}, led by Founding Managing Partner{" "}
          {BRAND_CONFIG.founder.name} (serving KSA, UAE, UK, and USA mandates), acts as data
          as data controller for information submitted through {BRAND_CONFIG.domain}. Privacy
          as data controller for information submitted through {BRAND_CONFIG.domain}. Privacy
          inquiries may be directed to{" "}
          <a
            href={`mailto:${BRAND_CONFIG.contact.privacyEmail}`}
            className="text-[#1B4D4E] underline"
          >
            {BRAND_CONFIG.contact.privacyEmail}
          </a>
          .
        </p>
      </div>

      <div className="space-y-2">
        <h2 className="text-xl font-serif text-[#0D1B2A]">2. Categories of Data Collected</h2>
        <ul className="list-disc list-inside space-y-1 text-[#4A5565]">
          <li>
            <strong>Mandate &amp; Contact Submissions:</strong> Name, business email,
            telephone/WhatsApp, organization, title, jurisdiction, inquiry brief, and optional
            RFP documents.
          </li>
          <li>
            <strong>Diagnostic Tool Snapshots:</strong> Optional organization/email and
            self-entered numerical inputs when you explicitly choose to save a diagnostic result.
          </li>
          <li>
            <strong>Executive Dispatch Subscriptions:</strong> Email address and optional name
            upon opt-in.
          </li>
          <li>
            <strong>Security &amp; Anti-Abuse Logs:</strong> Transient IP rate-limiting
            counters to prevent automated spam or denial-of-service abuse.
          </li>
        </ul>
      </div>

      <div className="space-y-2">
        <h2 className="text-xl font-serif text-[#0D1B2A]">3. Lawful Bases &amp; Purpose</h2>
        <p>
          We process personal data solely for: (a) responding to pre-contractual advisory
          requests and evaluating conflicts of interest; (b) explicit consent for executive
          dispatch newsletters or optional analytics cookies; and (c) legitimate security
          interests in protecting RFP intake infrastructure.
        </p>
      </div>

      <div className="space-y-2">
        <h2 className="text-xl font-serif text-[#0D1B2A]">
          4. RFP Confidentiality &amp; Storage Isolation
        </h2>
        <p>
          Uploaded RFP files are renamed using non-guessable identifiers and stored outside the
          public web directory, accessible exclusively to authenticated firm administrators. We
          never sell, rent, or broker client or prospect contact data.
        </p>
      </div>

      <div className="space-y-2">
        <h2 className="text-xl font-serif text-[#0D1B2A]">
          5. Retention, Cross-Border Safeguards &amp; Rights
        </h2>
        <p>
          Unconverted inquiry records are reviewed annually and purged or anonymized when no
          longer required for conflict-checking or statutory retention. Depending on your
          jurisdiction, you hold rights of access, rectification, erasure, restriction,
          portability, and consent withdrawal by contacting{" "}
          {BRAND_CONFIG.contact.privacyEmail}.
        </p>
      </div>
    </LegalShell>
  );
}
