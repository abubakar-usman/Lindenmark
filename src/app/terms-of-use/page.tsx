import type { Metadata } from "next";
import { BRAND_CONFIG } from "@/config/brand";
import { LegalShell } from "@/components/legal/LegalShell";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: `Website terms of use, intellectual property ownership, and liability limitations for ${BRAND_CONFIG.name}.`,
};

export default function TermsOfUsePage() {
  return (
    <LegalShell
      title="Terms of Use"
      subtitle="Governing access to editorial briefings, interactive diagnostic tools, and digital materials."
    >
      <div className="space-y-2">
        <h2 className="text-xl font-serif text-[#0D1B2A]">1. Intellectual Property</h2>
        <p>
          All original text, branding, trademarks, analytical methodologies, and visual assets
          published on {BRAND_CONFIG.domain} remain the intellectual property of{" "}
          {BRAND_CONFIG.legal.entityName} unless otherwise attributed.
        </p>
      </div>

      <div className="space-y-2">
        <h2 className="text-xl font-serif text-[#0D1B2A]">2. Permitted Use</h2>
        <p>
          You may view, download, or print executive briefings for internal non-commercial
          board or educational evaluation. Automated scraping, mirroring, or misrepresentation
          of endorsement is strictly prohibited.
        </p>
      </div>

      <div className="space-y-2">
        <h2 className="text-xl font-serif text-[#0D1B2A]">3. Limitation of Liability</h2>
        <p>
          Materials and interactive diagnostic tools on this site are provided &ldquo;as
          is&rdquo; for informational purposes. To the fullest extent permitted by law,{" "}
          {BRAND_CONFIG.legal.entityName} disclaims liability for decisions taken without a
          countersigned written engagement letter.
        </p>
      </div>

      <div className="space-y-2">
        <h2 className="text-xl font-serif text-[#0D1B2A]">4. Governing Law</h2>
        <p>
          These Terms are governed by the laws of{" "}
          <strong>{BRAND_CONFIG.legal.governingJurisdiction}</strong>.
        </p>
      </div>
    </LegalShell>
  );
}
