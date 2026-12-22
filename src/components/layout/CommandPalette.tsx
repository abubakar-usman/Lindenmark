"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Command } from "cmdk";
import {
  Search,
  Briefcase,
  Building2,
  Calculator,
  UserCheck,
  BookOpen,
  ShieldCheck,
  ArrowRight,
  X,
} from "lucide-react";

const COMMAND_ITEMS = [
  { group: "Practices", label: "CFO Advisory & Financial Transformation", href: "/practices/cfo-financial-advisory", icon: Briefcase },
  { group: "Practices", label: "Corporate Turnaround & Restructuring", href: "/practices/turnaround-restructuring", icon: Briefcase },
  { group: "Practices", label: "M&A & Deal Advisory", href: "/practices/ma-deal-advisory", icon: Briefcase },
  { group: "Practices", label: "ESG, Sustainability & Climate Finance", href: "/practices/esg-climate-finance", icon: Briefcase },
  { group: "Practices", label: "PPP & Infrastructure Advisory", href: "/practices/ppp-public-sector", icon: Briefcase },
  { group: "Practices", label: "Governance, Risk, Audit & Law", href: "/practices/governance-risk-compliance", icon: Briefcase },

  { group: "Diagnostics", label: "Cash Runway & Working Capital Diagnostic", href: "/tools/cash-runway-diagnostic", icon: Calculator },
  { group: "Diagnostics", label: "ESG & IFRS S1/S2 Readiness Self-Check", href: "/tools/esg-readiness-check", icon: Calculator },
  { group: "Diagnostics", label: "PPP Project Bankability Pre-Screen", href: "/tools/ppp-bankability-screen", icon: Calculator },

  { group: "Leadership & Firm", label: "Rizwan Ahmad Malik — Founding Principal", href: "/leadership", icon: UserCheck },
  { group: "Leadership & Firm", label: "C-Suite Executive Agenda Lenses", href: "/c-suite", icon: Building2 },
  { group: "Leadership & Firm", label: "ESG & Climate Finance Hub", href: "/esg-climate", icon: ShieldCheck },
  { group: "Leadership & Firm", label: "Operating Locations (KSA · UAE · UK · USA)", href: "/global-presence", icon: Building2 },
  { group: "Leadership & Firm", label: "Insights Knowledge Base", href: "/insights", icon: BookOpen },
  { group: "Leadership & Firm", label: "Submit Confidential RFP / Mandate", href: "/contact?tab=rfp", icon: ArrowRight },
];

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => !prev);
      }
    };
    const onOpenCustom = () => setOpen(true);

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("lindenmark:open-command", onOpenCustom);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("lindenmark:open-command", onOpenCustom);
    };
  }, []);

  const navigate = (href: string) => {
    setOpen(false);
    router.push(href);
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[70] flex items-start justify-center bg-[#0D1B2A]/70 backdrop-blur-sm pt-20 px-4"
      role="dialog"
      aria-modal="true"
      aria-label="Global navigation search"
      onClick={() => setOpen(false)}
    >
      <div
        className="w-full max-w-xl rounded-xl border border-[#A9844F]/30 bg-[#FFFFFF] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <Command label="Search Lindenmark Advisory Group">
          <div className="flex items-center border-b border-[#0D1B2A]/10 px-4 py-3">
            <Search className="w-4 h-4 text-[#1B4D4E] mr-3 shrink-0" />
            <Command.Input
              autoFocus
              placeholder="Search practices, sectors, diagnostics, leadership..."
              className="w-full bg-transparent text-sm text-[#121821] placeholder:text-[#4A5565] focus:outline-none"
            />
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="ml-2 rounded p-1 text-[#4A5565] hover:bg-[#EFECE6]"
              aria-label="Close search"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <Command.List className="max-h-96 overflow-y-auto p-2">
            <Command.Empty className="py-8 text-center text-sm text-[#4A5565]">
              No matching advisory routes found.
            </Command.Empty>
            {["Practices", "Diagnostics", "Leadership & Firm"].map((group) => (
              <Command.Group
                key={group}
                heading={group}
                className="px-2 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#A9844F]"
              >
                {COMMAND_ITEMS.filter((item) => item.group === group).map((item) => {
                  const Icon = item.icon;
                  return (
                    <Command.Item
                      key={item.href}
                      value={`${item.group} ${item.label}`}
                      onSelect={() => navigate(item.href)}
                      className="flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium text-[#121821] cursor-pointer aria-selected:bg-[#EFECE6] aria-selected:text-[#0D1B2A]"
                    >
                      <span className="flex items-center gap-2.5">
                        <Icon className="w-4 h-4 text-[#1B4D4E]" />
                        {item.label}
                      </span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#A9844F]" />
                    </Command.Item>
                  );
                })}
              </Command.Group>
            ))}
          </Command.List>
          <div className="border-t border-[#0D1B2A]/10 bg-[#F8F7F4] px-4 py-2 text-[11px] text-[#4A5565] flex justify-between">
            <span>Navigate with ↑ ↓ and Enter</span>
            <span>ESC to close</span>
          </div>
        </Command>
      </div>
    </div>
  );
}
