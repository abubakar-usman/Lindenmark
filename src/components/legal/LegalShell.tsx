import { BRAND_CONFIG } from "@/config/brand";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Scale } from "lucide-react";

export function LegalShell({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  return (
    <div className="pt-20">
      <section className="bg-[#0D1B2A] text-[#F8F7F4] py-14 border-b border-[#A9844F]/25">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-3">
          <Breadcrumbs items={[{ label: title }]} />
          <h1 className="text-3xl sm:text-5xl font-serif">{title}</h1>
          <p className="text-sm sm:text-base text-[#EFECE6]/80">{subtitle}</p>
          <p className="text-xs text-[#A9844F]">
            Effective: {BRAND_CONFIG.legal.effectiveDate} · Controller:{" "}
            {BRAND_CONFIG.legal.entityName}
          </p>
        </div>
      </section>

      <section className="bg-[#F8F7F4] py-12">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex items-start gap-3 rounded-xl border border-[#A9844F]/50 bg-[#EFECE6] p-4 text-xs text-[#0D1B2A]">
            <Scale className="h-4 w-4 text-[#A9844F] shrink-0 mt-0.5" />
            <div>
              <strong>Governance &amp; Legal Review Notice:</strong>{" "}
              {BRAND_CONFIG.legal.legalReviewNotice} Governing Jurisdiction:{" "}
              <code>{BRAND_CONFIG.legal.governingJurisdiction}</code>.
            </div>
          </div>

          <div className="rounded-2xl border border-[#0D1B2A]/12 bg-[#FFFFFF] p-6 sm:p-10 shadow-sm space-y-6 text-sm leading-relaxed text-[#121821]">
            {children}
          </div>
        </div>
      </section>
    </div>
  );
}
