import type { Metadata } from "next";
import Link from "next/link";
import { OPERATING_LOCATIONS } from "@/config/brand";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { LocationBadge } from "@/components/ui/LocationBadge";
import { AdvisoryGlobe3D } from "@/components/three/AdvisoryGlobe3D";
import { Globe2, ArrowUpRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Operating Locations & Cross-Border Coverage",
  description:
    "Lindenmark Advisory Group operating locations and cross-border coverage across Saudi Arabia (KSA), United Arab Emirates (UAE), United Kingdom (UK), and United States (USA).",
};

export default async function GlobalPresencePage({
  searchParams,
}: {
  searchParams: Promise<{ region?: string }>;
}) {
  const { region } = await searchParams;
  const activeRegion = region?.toLowerCase() || "";

  return (
    <div className="pt-20">
      <section className="bg-[#0D1B2A] text-[#F8F7F4] py-16 border-b border-[#A9844F]/25">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-4">
          <Breadcrumbs items={[{ label: "Global Presence" }]} />
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#A9844F]">
            <Globe2 className="h-4 w-4" />
            <span>Advisory Footprint · KSA · UAE · UK · USA</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-serif max-w-3xl">
            Operating Locations &amp; Cross-Border Advisory Coverage
          </h1>
          <p className="max-w-2xl text-base text-[#EFECE6]/85 leading-relaxed">
            Lindenmark Advisory Group serves boards, sovereign authorities, corporate groups,
            and institutional sponsors across Saudi Arabia (KSA), United Arab Emirates (UAE),
            United Kingdom (UK), and United States (USA).
          </p>
        </div>
      </section>

      <section className="bg-[#F8F7F4] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid gap-10 lg:grid-cols-12 items-start">
          <div className="lg:col-span-6 lg:sticky lg:top-24 space-y-4">
            <AdvisoryGlobe3D />
            <p className="text-xs text-[#4A5565] leading-relaxed">
              Interactive coverage globe illustrating principal-led delivery across Saudi
              Arabia (KSA), United Arab Emirates (UAE), United Kingdom (UK), and United States
              (USA).
            </p>
          </div>

          <div className="lg:col-span-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-2">
              <h2 className="text-2xl sm:text-3xl font-serif text-[#0D1B2A]">
                Four Operating Jurisdictions
              </h2>
              {activeRegion && (
                <Link
                  href="/global-presence"
                  className="text-xs font-semibold text-[#1B4D4E] underline"
                >
                  Show All Jurisdictions
                </Link>
              )}
            </div>

            <div className="space-y-3.5">
              {OPERATING_LOCATIONS.map((loc) => {
                const isHighlighted = activeRegion === loc.id;
                return (
                  <div
                    key={loc.id}
                    className={`rounded-2xl border p-5 transition-all space-y-3 ${
                      isHighlighted
                        ? "border-[#A9844F] bg-[#FFFFFF] shadow-md ring-2 ring-[#A9844F]/25"
                        : "border-[#0D1B2A]/12 bg-[#FFFFFF] shadow-xs hover:border-[#A9844F]/70"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <LocationBadge location={loc} size="md" />
                        <div>
                          <h3 className="text-lg font-serif font-semibold text-[#0D1B2A]">
                            {loc.name}{" "}
                            <span className="text-sm font-sans font-semibold text-[#1B4D4E]">
                              ({loc.shortCode})
                            </span>
                          </h3>
                          <p className="text-[11px] font-semibold uppercase tracking-wider text-[#A9844F]">
                            {loc.role}
                          </p>
                        </div>
                      </div>
                      <Link
                        href={`/contact?region=${loc.id}`}
                        className="inline-flex items-center gap-1 rounded-lg bg-[#0D1B2A] px-3 py-1.5 text-xs font-semibold text-[#F8F7F4] hover:bg-[#1B4D4E] shrink-0"
                      >
                        Inquire
                        <ArrowUpRight className="h-3.5 w-3.5 text-[#A9844F]" />
                      </Link>
                    </div>
                    <p className="text-sm leading-relaxed text-[#4A5565]">{loc.summary}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
