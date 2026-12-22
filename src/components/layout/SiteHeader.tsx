"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  ChevronDown,
  Menu,
  X,
  Search,
  Sun,
  Moon,
  ArrowUpRight,
  Briefcase,
  Building2,
  UserCheck,
  Landmark,
  Globe2,
  FolderCheck,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { OPERATING_LOCATIONS } from "@/config/brand";
import { LocationBadge } from "@/components/ui/LocationBadge";
import { useTheme } from "@/components/providers/ThemeProvider";

const PRACTICES_MENU = [
  {
    title: "CFO Advisory & Financial Transformation",
    href: "/practices/cfo-financial-advisory",
    tag: "16+ yrs Group CFO · FCMA",
  },
  {
    title: "Corporate Turnaround & Restructuring",
    href: "/practices/turnaround-restructuring",
    tag: "16+ yrs COO / Supply Chain",
  },
  {
    title: "M&A & Deal Advisory",
    href: "/practices/ma-deal-advisory",
    tag: "QoE · Valuation · PMI",
  },
  {
    title: "ESG, Sustainability & Climate Finance",
    href: "/practices/esg-climate-finance",
    tag: "Frankfurt School (A) · IFRS S1/S2",
  },
  {
    title: "PPP & Infrastructure Advisory",
    href: "/practices/ppp-public-sector",
    tag: "DG P4A · APMG PPP",
  },
  {
    title: "Governance, Risk, Audit & Law",
    href: "/practices/governance-risk-compliance",
    tag: "SECP · LL.B. · ACFE",
  },
];

const SECTORS_MENU = [
  { title: "FMCG, Food & Beverages", href: "/industries/fmcg-food-beverages" },
  { title: "Large-Scale Manufacturing", href: "/industries/large-scale-manufacturing" },
  { title: "Textiles & Export Value Chains", href: "/industries/textiles-exports" },
  { title: "Public Sector & Regulators", href: "/industries/public-sector-regulators" },
  { title: "Infrastructure & PPPs", href: "/industries/infrastructure-ppps" },
  { title: "Greenfield Capital Projects", href: "/industries/greenfield-capital-projects" },
  { title: "Public Listed & Conglomerates", href: "/industries/public-listed-conglomerates" },
  { title: "Private Equity & DFIs", href: "/industries/private-equity-dfis" },
  { title: "Agriculture & Energy Transition", href: "/industries/agriculture-energy-transition" },
];

const FIRM_MENU = [
  {
    title: "Leadership",
    desc: "Rizwan Ahmad Malik — 6 roles, 15 programs & 20 skills",
    href: "/leadership",
    icon: UserCheck,
  },
  {
    title: "About Group",
    desc: "Philosophy & 4-way institutional differentiator",
    href: "/about",
    icon: Landmark,
  },
  {
    title: "Global Presence",
    desc: "Operating coverage across KSA, UAE, UK & USA",
    href: "/global-presence",
    icon: Globe2,
  },
  {
    title: "Case Studies",
    desc: "Client-cleared briefings & NDA track record",
    href: "/case-studies",
    icon: FolderCheck,
  },
];

export function SiteHeader() {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<"advisory" | "firm" | null>(null);
  const [locationsOpen, setLocationsOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  const isHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setLocationsOpen(false);
        setOpenMenu(null);
      }
    };
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  const [prevPath, setPrevPath] = useState(pathname);
  if (prevPath !== pathname) {
    setPrevPath(pathname);
    if (openMenu !== null) setOpenMenu(null);
    if (locationsOpen) setLocationsOpen(false);
    if (mobileOpen) setMobileOpen(false);
  }

  if (pathname.startsWith("/admin")) {
    return null;
  }

  const darkHeader = theme === "dark" || (isHome && !scrolled && !openMenu);

  return (
    <header
      ref={headerRef}
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b",
        darkHeader
          ? "bg-[#0D1B2A]/85 backdrop-blur-md border-white/10 text-[#F8F7F4]"
          : "bg-[#F8F7F4]/95 backdrop-blur-md border-[#0D1B2A]/10 text-[#0D1B2A] shadow-sm"
      )}
      onMouseLeave={() => setOpenMenu(null)}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-18 items-center justify-between gap-4">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center shrink-0 whitespace-nowrap"
            aria-label="Lindenmark Advisory Group Home"
          >
            <Image
              src={darkHeader ? "/brand/logo-light.svg" : "/brand/logo-dark.svg"}
              alt="Lindenmark Advisory Group"
              width={200}
              height={32}
              priority
              className="h-8 w-auto"
            />
          </Link>

          {/* 6-Item Single-Line Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-5 xl:gap-6 text-sm font-medium"
          >
            <button
              type="button"
              onMouseEnter={() => {
                setOpenMenu("advisory");
                setLocationsOpen(false);
              }}
              onClick={() => {
                setLocationsOpen(false);
                setOpenMenu((prev) => (prev === "advisory" ? null : "advisory"));
              }}
              className="inline-flex items-center gap-1 py-2 whitespace-nowrap shrink-0 hover:text-[#A9844F] transition-colors"
            >
              <span>Advisory</span>
              <ChevronDown
                className={cn(
                  "h-3.5 w-3.5 transition-transform",
                  openMenu === "advisory" && "rotate-180"
                )}
              />
            </button>

            <Link
              href="/c-suite"
              className="py-2 whitespace-nowrap shrink-0 hover:text-[#A9844F] transition-colors"
            >
              C-Suite
            </Link>

            <Link
              href="/esg-climate"
              className="py-2 whitespace-nowrap shrink-0 hover:text-[#A9844F] transition-colors"
            >
              ESG &amp; Climate
            </Link>

            <button
              type="button"
              onMouseEnter={() => {
                setOpenMenu("firm");
                setLocationsOpen(false);
              }}
              onClick={() => {
                setLocationsOpen(false);
                setOpenMenu((prev) => (prev === "firm" ? null : "firm"));
              }}
              className="inline-flex items-center gap-1 py-2 whitespace-nowrap shrink-0 hover:text-[#A9844F] transition-colors"
            >
              <span>Firm</span>
              <ChevronDown
                className={cn(
                  "h-3.5 w-3.5 transition-transform",
                  openMenu === "firm" && "rotate-180"
                )}
              />
            </button>

            <Link
              href="/insights"
              className="py-2 whitespace-nowrap shrink-0 hover:text-[#A9844F] transition-colors"
            >
              Insights
            </Link>

            <Link
              href="/tools"
              className="py-2 whitespace-nowrap shrink-0 hover:text-[#A9844F] transition-colors"
            >
              Tools
            </Link>
          </nav>

          {/* Compact Right Utility Cluster */}
          <div className="flex items-center gap-2 shrink-0">
            {/* Locations Dropdown */}
            <div className="relative hidden md:block">
              <button
                type="button"
                aria-expanded={locationsOpen}
                aria-haspopup="menu"
                onClick={() => {
                  setOpenMenu(null);
                  setLocationsOpen((prev) => !prev);
                }}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors",
                  darkHeader
                    ? "border-white/20 text-[#F8F7F4] hover:border-[#A9844F]"
                    : "border-[#0D1B2A]/15 text-[#0D1B2A] hover:border-[#1B4D4E]"
                )}
              >
                <span>Locations</span>
                <ChevronDown
                  className={cn(
                    "h-3.5 w-3.5 transition-transform",
                    locationsOpen && "rotate-180"
                  )}
                />
              </button>

              {locationsOpen && (
                <div
                  role="menu"
                  aria-label="Operating Jurisdictions"
                  className={cn(
                    "absolute right-0 mt-2 w-68 rounded-xl border p-2 shadow-2xl z-50",
                    darkHeader
                      ? "border-[#A9844F]/35 bg-[#0D1B2A] text-[#F8F7F4]"
                      : "border-[#0D1B2A]/12 bg-[#FFFFFF] text-[#0D1B2A]"
                  )}
                >
                  <div className="px-2.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#A9844F]">
                    Operating Jurisdictions
                  </div>
                  <div className="space-y-1">
                    {OPERATING_LOCATIONS.map((loc) => (
                      <Link
                        key={loc.id}
                        role="menuitem"
                        href={`/global-presence?region=${loc.id}`}
                        onClick={() => setLocationsOpen(false)}
                        className={cn(
                          "flex items-center justify-between gap-2.5 rounded-lg px-2.5 py-2 text-xs transition-colors",
                          darkHeader ? "hover:bg-[#16263A]" : "hover:bg-[#F8F7F4]"
                        )}
                      >
                        <span className="flex items-center gap-2.5">
                          <LocationBadge location={loc} dark={darkHeader} />
                          <span className="font-semibold whitespace-nowrap">
                            {loc.name}
                          </span>
                        </span>
                        <span className="text-[11px] font-semibold text-[#A9844F] whitespace-nowrap">
                          {loc.shortCode}
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Search Icon-Only Trigger (Ctrl+K / Cmd+K active in background) */}
            <button
              type="button"
              onClick={() => window.dispatchEvent(new Event("lindenmark:open-command"))}
              className={cn(
                "inline-flex h-9 w-9 items-center justify-center rounded-full shrink-0 transition-colors",
                darkHeader
                  ? "text-[#F8F7F4]/85 hover:bg-white/10 hover:text-[#A9844F]"
                  : "text-[#0D1B2A]/80 hover:bg-[#0D1B2A]/10 hover:text-[#1B4D4E]"
              )}
              aria-label="Search"
            >
              <Search className="h-4 w-4" />
            </button>

            {/* Circular Sun / Moon Theme Toggle */}
            <button
              type="button"
              onClick={toggleTheme}
              className={cn(
                "inline-flex h-9 w-9 items-center justify-center rounded-full border shrink-0 transition-colors",
                darkHeader
                  ? "border-white/20 text-[#A9844F] hover:border-[#A9844F] hover:bg-white/10"
                  : "border-[#0D1B2A]/15 text-[#0D1B2A] hover:border-[#1B4D4E] hover:bg-[#EFECE6]"
              )}
              aria-label="Toggle theme"
              title={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
            >
              {theme === "dark" ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </button>

            {/* Compact Primary CTA */}
            <Link
              href="/contact?tab=rfp"
              className="hidden sm:inline-flex items-center gap-1 rounded-lg bg-[#1B4D4E] px-3 py-2 text-xs font-semibold text-[#F8F7F4] hover:bg-[#143c3d] transition-colors shadow-sm whitespace-nowrap shrink-0"
            >
              <span>Confidential RFP</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#A9844F]" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden rounded-lg p-2 hover:bg-black/10 shrink-0"
              aria-label="Toggle navigation menu"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Advisory Mega-Menu (Practices & Industries) */}
      {openMenu === "advisory" && (
        <div
          className={cn(
            "hidden lg:block border-t shadow-xl",
            darkHeader
              ? "border-white/10 bg-[#0D1B2A] text-[#F8F7F4]"
              : "border-[#0D1B2A]/10 bg-[#FFFFFF] text-[#121821]"
          )}
        >
          <div className="mx-auto max-w-7xl px-6 lg:px-8 py-7 grid grid-cols-12 gap-8">
            <div className="col-span-6 space-y-3 border-r border-current/10 pr-6">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A9844F]">
                  Practices (6)
                </span>
                <Link
                  href="/practices"
                  className="text-xs font-semibold text-[#1B4D4E] hover:underline"
                >
                  All Practices →
                </Link>
              </div>
              <div className="grid grid-cols-1 gap-2">
                {PRACTICES_MENU.map((p) => (
                  <Link
                    key={p.href}
                    href={p.href}
                    className={cn(
                      "flex items-center justify-between rounded-lg border px-3 py-2 text-xs transition-colors",
                      darkHeader
                        ? "border-white/10 bg-[#16263A] hover:border-[#A9844F]"
                        : "border-[#0D1B2A]/10 bg-[#F8F7F4] hover:border-[#A9844F]"
                    )}
                  >
                    <span className="font-semibold flex items-center gap-2">
                      <Briefcase className="h-3.5 w-3.5 text-[#A9844F] shrink-0" />
                      {p.title}
                    </span>
                    <span className="text-[10px] opacity-70">{p.tag}</span>
                  </Link>
                ))}
              </div>
            </div>

            <div className="col-span-6 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A9844F]">
                  Industries (9)
                </span>
                <Link
                  href="/industries"
                  className="text-xs font-semibold text-[#1B4D4E] hover:underline"
                >
                  All Industries →
                </Link>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {SECTORS_MENU.map((s) => (
                  <Link
                    key={s.href}
                    href={s.href}
                    className={cn(
                      "flex items-center gap-2 rounded-lg border px-3 py-2 text-xs font-medium transition-colors",
                      darkHeader
                        ? "border-white/10 bg-[#16263A] hover:border-[#A9844F]"
                        : "border-[#0D1B2A]/10 bg-[#F8F7F4] hover:border-[#A9844F]"
                    )}
                  >
                    <Building2 className="h-3.5 w-3.5 text-[#1B4D4E] shrink-0" />
                    <span>{s.title}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Firm Mega-Menu */}
      {openMenu === "firm" && (
        <div
          className={cn(
            "hidden lg:block border-t shadow-xl",
            darkHeader
              ? "border-white/10 bg-[#0D1B2A] text-[#F8F7F4]"
              : "border-[#0D1B2A]/10 bg-[#FFFFFF] text-[#121821]"
          )}
        >
          <div className="mx-auto max-w-7xl px-6 lg:px-8 py-6 grid grid-cols-4 gap-4">
            {FIRM_MENU.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "rounded-xl border p-4 space-y-1.5 transition-colors",
                    darkHeader
                      ? "border-white/10 bg-[#16263A] hover:border-[#A9844F]"
                      : "border-[#0D1B2A]/10 bg-[#F8F7F4] hover:border-[#A9844F]"
                  )}
                >
                  <div className="flex items-center gap-2 text-sm font-serif font-semibold">
                    <Icon className="h-4 w-4 text-[#A9844F]" />
                    <span>{item.title}</span>
                  </div>
                  <p className="text-xs opacity-75 leading-relaxed">{item.desc}</p>
                </Link>
              );
            })}
          </div>
        </div>
      )}

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#0D1B2A]/10 bg-[#0D1B2A] text-[#F8F7F4] px-5 py-6 space-y-5 max-h-[84vh] overflow-y-auto">
          <div className="space-y-2">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A9844F]">
              Advisory &amp; Mandates
            </p>
            <div className="grid grid-cols-2 gap-2 text-sm font-medium">
              <Link href="/practices" className="rounded-lg bg-[#16263A] px-3.5 py-2.5">
                Practices (6)
              </Link>
              <Link href="/industries" className="rounded-lg bg-[#16263A] px-3.5 py-2.5">
                Industries (9)
              </Link>
              <Link href="/c-suite" className="rounded-lg bg-[#16263A] px-3.5 py-2.5">
                C-Suite
              </Link>
              <Link href="/esg-climate" className="rounded-lg bg-[#16263A] px-3.5 py-2.5">
                ESG &amp; Climate
              </Link>
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A9844F]">
              Firm &amp; Intelligence
            </p>
            <div className="grid grid-cols-2 gap-2 text-sm font-medium">
              <Link href="/leadership" className="rounded-lg bg-[#16263A] px-3.5 py-2.5">
                Leadership
              </Link>
              <Link href="/about" className="rounded-lg bg-[#16263A] px-3.5 py-2.5">
                About Group
              </Link>
              <Link href="/global-presence" className="rounded-lg bg-[#16263A] px-3.5 py-2.5">
                Global Presence
              </Link>
              <Link href="/case-studies" className="rounded-lg bg-[#16263A] px-3.5 py-2.5">
                Case Studies
              </Link>
              <Link href="/insights" className="rounded-lg bg-[#16263A] px-3.5 py-2.5">
                Insights
              </Link>
              <Link href="/tools" className="rounded-lg bg-[#16263A] px-3.5 py-2.5">
                Tools
              </Link>
            </div>
          </div>

          <div className="space-y-2 border-t border-white/10 pt-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A9844F]">
              Operating Jurisdictions
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {OPERATING_LOCATIONS.map((loc) => (
                <Link
                  key={loc.id}
                  href={`/global-presence?region=${loc.id}`}
                  className="flex items-center justify-between rounded-lg bg-[#16263A] px-3 py-2 text-xs"
                >
                  <span className="flex items-center gap-2">
                    <LocationBadge location={loc} dark />
                    <span className="font-medium">{loc.name}</span>
                  </span>
                  <span className="text-[#A9844F] font-semibold">{loc.shortCode}</span>
                </Link>
              ))}
            </div>
          </div>

          <Link
            href="/contact?tab=rfp"
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#A9844F] px-4 py-3 text-sm font-semibold text-[#0D1B2A]"
          >
            Confidential RFP
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      )}
    </header>
  );
}
