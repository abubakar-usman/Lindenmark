import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { BRAND_CONFIG, OPERATING_LOCATIONS } from "@/config/brand";
import { formatDate } from "@/lib/utils";
import { AmbientVideo } from "@/components/media/AmbientVideo";
import { SafeImage } from "@/components/media/SafeImage";
import { LocationBadge } from "@/components/ui/LocationBadge";
import {
  RevealBlock,
  AnimatedCounter,
  MagneticButton,
  TiltCard,
} from "@/components/motion/MotionPrimitives";
import { GlassPrismCanvas } from "@/components/three/GlassPrismCanvas";
import { AdvisoryGlobe3D } from "@/components/three/AdvisoryGlobe3D";
import { CsuiteAgendaTabs } from "@/components/home/CsuiteAgendaTabs";
import { DiagnosticsPromo } from "@/components/home/DiagnosticsPromo";
import { NewsletterForm } from "@/components/home/NewsletterForm";
import {
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
  Leaf,
  Globe2,
  Award,
  CheckCircle2,
  FileText,
} from "lucide-react";

export const dynamic = "force-dynamic";

const TURNAROUND_STEPS = [
  {
    step: "01",
    title: "Diagnose",
    detail:
      "Rapid 14-day liquidity triage, 13-week direct cash visibility, SKU margin mapping, and internal-control red-flag forensic screening.",
  },
  {
    step: "02",
    title: "Stabilize",
    detail:
      "Stop cash burn via working-capital liberation (DSO/DIO compression), supplier triage, and senior lender covenant alignment.",
  },
  {
    step: "03",
    title: "Restructure",
    detail:
      "Re-engineer supply-chain throughput, implement target costing and ERP finance governance, and restructure debt obligations.",
  },
  {
    step: "04",
    title: "Sustain",
    detail:
      "Institutionalize board Audit & Risk Committee reporting, IFRS S1/S2 climate capital readiness, and disciplined capital allocation.",
  },
];

export default async function HomePage() {
  const [practices, trendingPosts, latestPosts] = await Promise.all([
    prisma.practiceArea.findMany({ orderBy: { orderIndex: "asc" } }),
    prisma.insightPost.findMany({
      where: { status: "PUBLISHED", trendingRank: { not: null } },
      orderBy: { trendingRank: "asc" },
      take: 4,
    }),
    prisma.insightPost.findMany({
      where: { status: "PUBLISHED" },
      orderBy: [{ publishedAt: "desc" }, { createdAt: "desc" }],
      take: 3,
    }),
  ]);

  return (
    <div className="flex flex-col">
      {/* SECTION 1: CINEMATIC HERO */}
      <section className="relative min-h-[92vh] flex items-center bg-[#0D1B2A] text-[#F8F7F4] overflow-hidden pt-20">
        <AmbientVideo
          mp4Src="/video/hero-skyline.mp4"
          webmSrc="/video/hero-skyline.webm"
          posterSrc="/video/hero-skyline-poster.webp"
          alt="Dusk architectural financial skyline"
          className="absolute inset-0 h-full w-full object-cover opacity-45"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#0D1B2A] via-[#0D1B2A]/88 to-[#0D1B2A]/60"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#0D1B2A] via-transparent to-[#0D1B2A]/45"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="grid gap-10 lg:grid-cols-12 items-center">
            <div className="lg:col-span-8 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#A9844F]/45 bg-[#16263A]/80 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#A9844F]">
                <span>{BRAND_CONFIG.name}</span>
                <span className="text-white/30">·</span>
                <span>Independent International Advisory</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-medium tracking-tight leading-[1.08] text-[#F8F7F4]">
                Financial Rigor.{" "}
                <span className="text-[#A9844F]">Operational Turnaround.</span>{" "}
                Sustainable Capital.
              </h1>

              <p className="max-w-2xl text-base sm:text-lg leading-relaxed text-[#EFECE6]/85">
                Executive CFO transformation, distressed turnaround execution, M&amp;A due diligence,
                public-private infrastructure structuring, and climate finance across{" "}
                <strong className="font-semibold text-white">
                  Saudi Arabia (KSA), UAE, UK, and USA
                </strong>{" "}
                mandates—led by Founding Principal{" "}
                <strong className="font-semibold text-white">
                  {BRAND_CONFIG.founder.name}
                </strong>
                .
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <MagneticButton>
                  <Link
                    href="/contact?tab=rfp"
                    className="inline-flex items-center gap-2 rounded-lg bg-[#A9844F] px-6 py-3.5 text-sm font-semibold text-[#0D1B2A] hover:bg-[#bfa06e] transition-colors shadow-lg"
                  >
                    Initiate Confidential Mandate
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </MagneticButton>
                <Link
                  href="/tools"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#F8F7F4]/30 bg-[#16263A]/70 px-6 py-3.5 text-sm font-semibold text-[#F8F7F4] hover:border-[#A9844F] transition-colors"
                >
                  Run Executive Diagnostics
                  <ArrowRight className="h-4 w-4 text-[#A9844F]" />
                </Link>
              </div>

              {/* Verified Pedigree Anchor Strip */}
              <div className="pt-6 border-t border-white/15">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A9844F] mb-2">
                  Verified Principal Institutional Pedigree
                </p>
                <p className="text-xs sm:text-sm text-[#EFECE6]/80 leading-relaxed">
                  Big Four Audit (Ernst &amp; Young) &nbsp;·&nbsp; Apex Corporate Regulator (SECP)
                  &nbsp;·&nbsp; Public-Private Partnership Authority (P4A) &nbsp;·&nbsp; Frankfurt
                  School Climate Finance (Grade A) &nbsp;·&nbsp; MBA-LUMS &nbsp;·&nbsp; FCMA
                  &nbsp;·&nbsp; LL.B. &nbsp;·&nbsp; APMG Certified PPP
                </p>
              </div>
            </div>

            <div className="hidden lg:block lg:col-span-4 h-[360px]">
              <GlassPrismCanvas />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: NUMBERED TRENDING BRIEFINGS (01–04) */}
      <section className="bg-[#EFECE6] border-b border-[#0D1B2A]/10 py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#1B4D4E]">
                Executive Intelligence
              </span>
              <h2 className="mt-1 text-2xl sm:text-3xl font-serif text-[#0D1B2A]">
                Trending Boardroom Briefings
              </h2>
            </div>
            <Link
              href="/insights"
              className="text-xs font-semibold uppercase tracking-wider text-[#1B4D4E] hover:underline"
            >
              View Knowledge Base →
            </Link>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {trendingPosts.map((post, idx) => (
              <Link
                key={post.id}
                href={`/insights/${post.slug}`}
                className="group rounded-xl border border-[#0D1B2A]/12 bg-[#FFFFFF] p-5 hover:border-[#A9844F] hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-serif text-2xl font-medium text-[#A9844F] tabular-nums">
                      0{post.trendingRank ?? idx + 1}
                    </span>
                    <span className="rounded bg-[#F8F7F4] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#1B4D4E]">
                      {post.category}
                    </span>
                  </div>
                  <h3 className="mt-3 text-base font-serif font-medium text-[#0D1B2A] group-hover:text-[#1B4D4E] leading-snug">
                    {post.title}
                  </h3>
                </div>
                <div className="mt-4 pt-3 border-t border-[#0D1B2A]/10 flex items-center justify-between text-[11px] text-[#4A5565] tabular-nums">
                  <span>{post.readTimeMin} min read</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#A9844F]" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: VERIFIED TRACK-RECORD KPI BAR */}
      <section className="bg-[#FFFFFF] border-b border-[#0D1B2A]/10 py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5">
            {BRAND_CONFIG.kpis.map((kpi) => (
              <div key={kpi.label} className="border-l-2 border-[#A9844F] pl-4 space-y-1">
                <div className="text-3xl sm:text-4xl font-serif font-semibold text-[#0D1B2A]">
                  <AnimatedCounter value={kpi.value} suffix={kpi.suffix} />
                </div>
                <p className="text-xs font-medium text-[#4A5565] leading-snug">{kpi.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: ADVISORY PRACTICES 2x3 GRID */}
      <section className="bg-[#F8F7F4] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealBlock className="max-w-3xl mb-12 space-y-3">
            <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#A9844F]">
              Integrated Capabilities
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif text-[#0D1B2A]">
              Six Core Advisory Practices Anchored in Verified Execution
            </h2>
            <p className="text-base text-[#4A5565] leading-relaxed">
              Every practice pillar connects directly to seasoned C-suite, Big Four, regulatory,
              and international climate-finance leadership—never generic slideware.
            </p>
          </RevealBlock>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {practices.map((practice) => (
              <TiltCard key={practice.id}>
                <Link
                  href={`/practices/${practice.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#0D1B2A]/12 bg-[#FFFFFF] shadow-sm hover:border-[#A9844F] hover:shadow-lg transition-all"
                >
                  <div className="relative h-44 w-full overflow-hidden bg-[#0D1B2A]">
                    <SafeImage
                      src={practice.heroImage}
                      alt={practice.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105 opacity-90"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0D1B2A]/85 via-transparent to-transparent" />
                    <span className="absolute bottom-3 left-4 rounded bg-[#0D1B2A]/85 border border-[#A9844F]/40 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#A9844F]">
                      {practice.credentialAnchor}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <h3 className="text-xl font-serif text-[#0D1B2A] group-hover:text-[#1B4D4E] transition-colors">
                        {practice.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#4A5565]">
                        {practice.subtitle}
                      </p>
                    </div>
                    <div className="mt-5 pt-4 border-t border-[#0D1B2A]/10 flex items-center justify-between text-xs font-semibold text-[#1B4D4E]">
                      <span>Explore Practice Deep Dive</span>
                      <ArrowRight className="h-4 w-4 text-[#A9844F] group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </Link>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: TURNAROUND & VALUE PLAYBOOK (DARK BAND) */}
      <section className="bg-[#0D1B2A] text-[#F8F7F4] py-20 border-y border-[#A9844F]/25">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealBlock className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl space-y-3">
              <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#A9844F]">
                Option D Execution Playbook
              </span>
              <h2 className="text-3xl sm:text-4xl font-serif text-[#F8F7F4]">
                The Turnaround &amp; Value-Recovery Sequence
              </h2>
            </div>
            <Link
              href="/practices/turnaround-restructuring"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#A9844F] hover:text-white"
            >
              Inspect Turnaround Practice <ArrowRight className="h-4 w-4" />
            </Link>
          </RevealBlock>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {TURNAROUND_STEPS.map((item) => (
              <RevealBlock
                key={item.step}
                className="rounded-2xl border border-white/10 bg-[#16263A] p-6 space-y-3 hover:border-[#A9844F]/60 transition-colors"
              >
                <span className="font-serif text-3xl text-[#A9844F] tabular-nums">
                  {item.step}
                </span>
                <h3 className="text-xl font-serif text-white">{item.title}</h3>
                <p className="text-sm leading-relaxed text-[#EFECE6]/80">{item.detail}</p>
              </RevealBlock>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6: C-SUITE EXECUTIVE AGENDA LENSES */}
      <section className="bg-[#EFECE6] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealBlock className="max-w-3xl mb-10 space-y-3">
            <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#1B4D4E]">
              Decision-Maker Perspectives
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif text-[#0D1B2A]">
              C-Suite &amp; Sovereign Agenda Lenses
            </h2>
            <p className="text-base text-[#4A5565]">
              Select your executive mandate to review targeted governance, cash, and restructuring
              priorities.
            </p>
          </RevealBlock>

          <CsuiteAgendaTabs />
        </div>
      </section>

      {/* SECTION 7: ESG & CLIMATE FINANCE SPOTLIGHT */}
      <section className="relative bg-[#0D1B2A] text-[#F8F7F4] py-20 overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#1B4D4E] bg-[#1B4D4E]/30 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A9844F]">
                <Leaf className="h-3.5 w-3.5" />
                <span>Frankfurt School Climate Finance · EDHEC</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-serif leading-tight">
                IFRS S1/S2 Readiness &amp; Bankable Climate Capital
              </h2>
              <p className="text-base leading-relaxed text-[#EFECE6]/85">
                We convert sustainability mandates from compliance cost centers into strategic
                financing advantages—structuring auditable ISSB disclosures, decarbonization
                CAPEX economics, and blended DFI facilities.
              </p>
              <ul className="space-y-2.5 text-sm text-[#EFECE6]/90">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-[#A9844F] shrink-0 mt-0.5" />
                  <span>ISSB / IFRS S1 &amp; S2 gap assessments integrated with ERP ledgers</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-[#A9844F] shrink-0 mt-0.5" />
                  <span>Net-zero transition roadmaps for manufacturing, textiles &amp; agri-energy</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-[#A9844F] shrink-0 mt-0.5" />
                  <span>Green bond &amp; sustainability-linked debt structuring</span>
                </li>
              </ul>
              <div className="pt-2 flex flex-wrap gap-3">
                <Link
                  href="/esg-climate"
                  className="rounded-lg bg-[#1B4D4E] px-5 py-3 text-sm font-semibold text-white hover:bg-[#236263] transition-colors"
                >
                  Explore Climate Finance Hub
                </Link>
                <Link
                  href="/tools/esg-readiness-check"
                  className="rounded-lg border border-[#A9844F]/60 px-5 py-3 text-sm font-semibold text-[#A9844F] hover:bg-[#A9844F] hover:text-[#0D1B2A] transition-colors"
                >
                  Take ESG Readiness Self-Check
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative h-[340px] sm:h-[400px] rounded-2xl overflow-hidden border border-[#A9844F]/30 shadow-2xl">
                <AmbientVideo
                  mp4Src="/video/esg-energy.mp4"
                  webmSrc="/video/esg-energy.webm"
                  posterSrc="/video/esg-energy-poster.webp"
                  alt="Wind turbines and solar energy infrastructure"
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D1B2A]/75 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-xs text-[#EFECE6]">
                  <span className="font-semibold uppercase tracking-widest text-[#A9844F]">
                    Net-Zero &amp; Blended Finance
                  </span>
                  <span>IFRS S1 / S2 Aligned</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 8: INTERACTIVE DIAGNOSTICS HUB PROMO */}
      <section className="bg-[#F8F7F4] py-20 border-b border-[#0D1B2A]/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealBlock className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl space-y-2">
              <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#A9844F]">
                Self-Service Executive Tools
              </span>
              <h2 className="text-3xl sm:text-4xl font-serif text-[#0D1B2A]">
                Interactive Advisory Diagnostics
              </h2>
              <p className="text-sm sm:text-base text-[#4A5565]">
                Stress-test cash runway, IFRS S1/S2 readiness, or PPP concession bankability in
                real time and carry your diagnostic summary straight into a mandate brief.
              </p>
            </div>
            <Link
              href="/tools"
              className="text-xs font-semibold uppercase tracking-wider text-[#1B4D4E] hover:underline"
            >
              Open All Diagnostic Tools →
            </Link>
          </RevealBlock>

          <DiagnosticsPromo />
        </div>
      </section>

      {/* SECTION 9: GLOBAL ADVISORY REACH (3D GLOBE) */}
      <section className="bg-[#0D1B2A] text-[#F8F7F4] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 items-center">
            <div className="lg:col-span-6">
              <AdvisoryGlobe3D />
            </div>
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#A9844F]">
                <Globe2 className="h-4 w-4" />
                <span>Advisory Coverage Footprint</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-serif">
                Serving Saudi Arabia (KSA), UAE, UK &amp; USA Mandates
              </h2>
              <p className="text-base leading-relaxed text-[#EFECE6]/85">
                Lindenmark delivers principal-led CFO transformation, corporate turnaround, M&amp;A
                diligence, PPP structuring, and climate-finance execution across four dedicated
                jurisdictions—without bloated branch overhead.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {OPERATING_LOCATIONS.map((loc) => (
                  <Link
                    key={loc.id}
                    href={`/global-presence?region=${loc.id}`}
                    className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#16263A] px-4 py-3 hover:border-[#A9844F]/70 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <LocationBadge location={loc} dark />
                      <div>
                        <p className="text-sm font-semibold text-white">{loc.name}</p>
                        <p className="text-[11px] text-[#A9844F]">{loc.role}</p>
                      </div>
                    </div>
                    <span className="text-xs font-semibold text-[#EFECE6]/70">
                      {loc.shortCode}
                    </span>
                  </Link>
                ))}
              </div>
              <Link
                href="/global-presence"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#A9844F] hover:text-white pt-1"
              >
                Explore All 4 Operating Jurisdictions <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 10: FOUNDING LEADERSHIP SNAPSHOT */}
      <section className="bg-[#EFECE6] py-20 border-b border-[#0D1B2A]/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-[#0D1B2A]/12 bg-[#FFFFFF] p-6 sm:p-10 shadow-sm grid gap-8 lg:grid-cols-12 items-center">
            <div className="lg:col-span-4 flex flex-col items-center text-center space-y-4">
              <div className="relative h-56 w-56 rounded-2xl overflow-hidden border-2 border-[#A9844F]/50 bg-[#0D1B2A] shadow-lg">
                <SafeImage
                  src="/images/logo.jpeg"
                  alt={`${BRAND_CONFIG.founder.name} — Lindenmark Monogram`}
                  fill
                  sizes="224px"
                  className="object-cover"
                />
              </div>
              <div>
                <h3 className="text-2xl font-serif text-[#0D1B2A]">
                  {BRAND_CONFIG.founder.name}
                </h3>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#1B4D4E] mt-1">
                  {BRAND_CONFIG.founder.title}
                </p>
              </div>
            </div>

            <div className="lg:col-span-8 space-y-5">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#A9844F]">
                <Award className="h-4 w-4" />
                <span>Verified Principal Credentials</span>
              </div>
              <p className="text-sm sm:text-base leading-relaxed text-[#4A5565]">
                {BRAND_CONFIG.founder.headline}
              </p>

              <div className="grid gap-3 sm:grid-cols-2">
                {[
                  {
                    title: "C-Suite & Operational Command",
                    desc: "16+ years Group CFO, Head of Supply Chain, COO & Board Director across FMCG, manufacturing & greenfield entities.",
                  },
                  {
                    title: "Big Four & Apex Regulators",
                    desc: "Former Manager Audit & Assurance at Ernst & Young, Deputy Director at SECP, and Director General at P4A.",
                  },
                  {
                    title: "Climate Finance & Law",
                    desc: "Frankfurt School Climate Finance (Grade A), EDHEC Climate Change, LL.B., ACFE USA & ICA Financial Crime.",
                  },
                  {
                    title: "Institutional Governance",
                    desc: "Fellow Chartered Management Accountant (FCMA), MBA (LUMS), and APMG Certified PPP Professional.",
                  },
                ].map((pillar) => (
                  <div
                    key={pillar.title}
                    className="rounded-xl bg-[#F8F7F4] border border-[#0D1B2A]/10 p-4"
                  >
                    <h4 className="font-sans text-sm font-semibold text-[#0D1B2A]">
                      {pillar.title}
                    </h4>
                    <p className="mt-1 text-xs leading-relaxed text-[#4A5565]">
                      {pillar.desc}
                    </p>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <Link
                  href="/leadership"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#0D1B2A] px-5 py-2.5 text-sm font-semibold text-[#F8F7F4] hover:bg-[#1B4D4E] transition-colors"
                >
                  Inspect Full 6-Role Career &amp; 15-Program Vault
                  <ArrowRight className="h-4 w-4 text-[#A9844F]" />
                </Link>
                <a
                  href={BRAND_CONFIG.founder.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-semibold text-[#1B4D4E] hover:underline"
                >
                  Verified LinkedIn Profile ↗
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 11: LATEST INSIGHTS FEED + NEWSLETTER */}
      <section className="bg-[#F8F7F4] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#A9844F]">
                Advisory Research
              </span>
              <h2 className="text-3xl sm:text-4xl font-serif text-[#0D1B2A]">
                Latest Perspectives &amp; Technical Briefings
              </h2>
            </div>
            <Link
              href="/insights"
              className="text-xs font-semibold uppercase tracking-wider text-[#1B4D4E] hover:underline"
            >
              Browse All Briefings →
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {latestPosts.map((post) => (
              <Link
                key={post.id}
                href={`/insights/${post.slug}`}
                className="group rounded-2xl border border-[#0D1B2A]/12 bg-[#FFFFFF] overflow-hidden shadow-sm hover:border-[#A9844F] hover:shadow-md transition-all flex flex-col"
              >
                <div className="relative h-48 w-full bg-[#0D1B2A]">
                  <SafeImage
                    src={post.coverImage}
                    alt={post.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider text-[#1B4D4E]">
                      <span>{post.category}</span>
                      <span className="text-[#4A5565] tabular-nums">
                        {post.readTimeMin} min
                      </span>
                    </div>
                    <h3 className="mt-2.5 text-xl font-serif text-[#0D1B2A] group-hover:text-[#1B4D4E] leading-snug">
                      {post.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#4A5565] line-clamp-3">
                      {post.excerpt}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-[#0D1B2A]/10 flex items-center justify-between text-xs text-[#4A5565]">
                    <span className="tabular-nums">{formatDate(post.publishedAt)}</span>
                    <span className="inline-flex items-center gap-1 font-semibold text-[#1B4D4E]">
                      <FileText className="h-3.5 w-3.5" /> Read Brief
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <NewsletterForm source="homepage" />
        </div>
      </section>

      {/* SECTION 12: CONFIDENTIAL MANDATE CTA */}
      <section className="bg-[#16263A] text-[#F8F7F4] py-16 border-t border-[#A9844F]/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#A9844F]">
              <ShieldCheck className="h-4 w-4" />
              <span>Strictly Confidential Intake</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif">
              Facing a Liquidity Inflection, Restructuring, or PPP Structuring Mandate?
            </h2>
            <p className="text-sm sm:text-base text-[#EFECE6]/80">
              Submit a confidential brief or upload an RFP package directly to our encrypted
              partner desk—assigned a tracked reference code immediately.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              href="/contact?tab=rfp"
              className="inline-flex items-center gap-2 rounded-lg bg-[#A9844F] px-6 py-3.5 text-sm font-semibold text-[#0D1B2A] hover:bg-[#bfa06e] transition-colors"
            >
              Open Confidential RFP Portal
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <a
              href={BRAND_CONFIG.founder.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-white/25 px-5 py-3.5 text-sm font-semibold text-white hover:border-[#A9844F] transition-colors"
            >
              Direct WhatsApp Desk
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
