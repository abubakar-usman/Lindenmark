"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { BRAND_CONFIG, OPERATING_LOCATIONS } from "@/config/brand";
import { LocationBadge } from "@/components/ui/LocationBadge";
import { Mail, Phone, Linkedin, Globe2, ShieldCheck } from "lucide-react";

export function SiteFooter() {
  const pathname = usePathname();
  if (pathname.startsWith("/admin")) {
    return null;
  }

  return (
    <footer className="bg-[#0D1B2A] text-[#EFECE6] border-t border-[#A9844F]/25">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" className="inline-block">
              <Image
                src="/brand/logo-light.svg"
                alt={BRAND_CONFIG.name}
                width={230}
                height={38}
                className="h-9 w-auto"
              />
            </Link>
            <p className="text-xs uppercase tracking-[0.2em] text-[#A9844F] font-semibold">
              {BRAND_CONFIG.tagline}
            </p>
            <p className="text-sm leading-relaxed text-[#EFECE6]/75 max-w-sm">
              Independent international advisory firm delivering CFO transformation, corporate
              turnaround, M&amp;A diligence, PPP structuring, and climate finance across Saudi
              Arabia (KSA), UAE, UK, and USA mandates.
            </p>
            <div className="pt-2 space-y-2 text-xs text-[#EFECE6]/80">
              <div className="flex items-center gap-2">
                <Globe2 className="h-3.5 w-3.5 text-[#A9844F] shrink-0" />
                <span>Coverage: KSA · UAE · UK · USA</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-3.5 w-3.5 text-[#A9844F] shrink-0" />
                <a href={BRAND_CONFIG.contact.phoneHref} className="hover:text-white">
                  {BRAND_CONFIG.contact.phoneDisplay}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 text-[#A9844F] shrink-0" />
                <a
                  href={`mailto:${BRAND_CONFIG.contact.inquiriesEmail}`}
                  className="hover:text-white"
                >
                  {BRAND_CONFIG.contact.inquiriesEmail}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Linkedin className="h-3.5 w-3.5 text-[#A9844F] shrink-0" />
                <a
                  href={BRAND_CONFIG.founder.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white"
                >
                  LinkedIn — {BRAND_CONFIG.founder.name}
                </a>
              </div>
            </div>
          </div>

          {/* Practice Pillars */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-[#A9844F]">
              Advisory Practices
            </h3>
            <ul className="space-y-2 text-sm text-[#EFECE6]/80">
              <li>
                <Link href="/practices/cfo-financial-advisory" className="hover:text-white">
                  CFO Advisory &amp; Finance
                </Link>
              </li>
              <li>
                <Link href="/practices/turnaround-restructuring" className="hover:text-white">
                  Corporate Turnaround
                </Link>
              </li>
              <li>
                <Link href="/practices/ma-deal-advisory" className="hover:text-white">
                  M&amp;A &amp; Deal Advisory
                </Link>
              </li>
              <li>
                <Link href="/practices/esg-climate-finance" className="hover:text-white">
                  ESG &amp; Climate Finance
                </Link>
              </li>
              <li>
                <Link href="/practices/ppp-public-sector" className="hover:text-white">
                  PPP &amp; Infrastructure
                </Link>
              </li>
              <li>
                <Link href="/practices/governance-risk-compliance" className="hover:text-white">
                  Governance, Risk &amp; Law
                </Link>
              </li>
            </ul>
          </div>

          {/* Operating Locations & Firm */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-[#A9844F]">
              Locations &amp; Firm
            </h3>
            <ul className="space-y-2 text-xs text-[#EFECE6]/80">
              {OPERATING_LOCATIONS.map((loc) => (
                <li key={loc.id}>
                  <Link
                    href={`/global-presence?region=${loc.id}`}
                    className="inline-flex items-center gap-2 hover:text-white"
                  >
                    <LocationBadge location={loc} dark />
                    <span>
                      {loc.name}{" "}
                      <span className="text-[#A9844F]">({loc.shortCode})</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <div className="pt-2 border-t border-white/10 space-y-1.5 text-sm text-[#EFECE6]/80">
              <div>
                <Link href="/leadership" className="hover:text-white">
                  Leadership
                </Link>
              </div>
              <div>
                <Link href="/tools" className="hover:text-white">
                  Diagnostic Tools
                </Link>
              </div>
              <div>
                <Link href="/insights" className="hover:text-white">
                  Insights Archive
                </Link>
              </div>
            </div>
          </div>

          {/* Legal & Governance */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-[#A9844F]">
              Legal &amp; Confidentiality
            </h3>
            <ul className="space-y-2 text-sm text-[#EFECE6]/80">
              <li>
                <Link href="/privacy-policy" className="hover:text-white">
                  Privacy Policy (GDPR / PDPL / PECA)
                </Link>
              </li>
              <li>
                <Link href="/cookie-policy" className="hover:text-white">
                  Cookie Policy
                </Link>
              </li>
              <li>
                <Link href="/terms-of-use" className="hover:text-white">
                  Terms of Use
                </Link>
              </li>
              <li>
                <Link href="/confidentiality-notice" className="hover:text-white">
                  Confidentiality &amp; NDA Notice
                </Link>
              </li>
              <li>
                <Link href="/disclaimer" className="hover:text-white">
                  Advisory &amp; Diagnostic Disclaimer
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => window.dispatchEvent(new Event("lindenmark:open-cookies"))}
                  className="text-left text-[#A9844F] hover:text-white underline text-sm"
                >
                  Cookie Settings
                </button>
              </li>
              <li className="pt-2">
                <Link
                  href="/admin"
                  className="inline-flex items-center gap-1.5 text-xs text-[#EFECE6]/55 hover:text-[#EFECE6]"
                >
                  <ShieldCheck className="h-3.5 w-3.5" /> Partner Portal
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#EFECE6]/60">
          <p>
            © {new Date().getFullYear()} {BRAND_CONFIG.name}. Original Independent Advisory
            Platform.
          </p>
          <p>
            Founding Managing Partner: {BRAND_CONFIG.founder.name} · Advisory Footprint: KSA ·
            UAE · UK · USA
          </p>
        </div>
      </div>
    </footer>
  );
}
