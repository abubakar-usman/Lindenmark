"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";

export interface CsuiteAgendaItem {
  key: string;
  role: string;
  title: string;
  mandate: string;
  priorities: string[];
  practiceSlug: string;
  practiceLabel: string;
}

export const CSUITE_AGENDAS: CsuiteAgendaItem[] = [
  {
    key: "ceo",
    role: "CEO",
    title: "Enterprise Value, Capital Discipline & Strategic Turnaround",
    mandate:
      "Aligning multi-plant operations, capital allocation, and board accountability around resilient cash generation.",
    priorities: [
      "Portfolio restructuring and exit of margin-dilutive business lines",
      "Cross-functional C-suite turnaround PMO with 90-day milestones",
      "Strategic M&A readiness and greenfield expansion governance",
    ],
    practiceSlug: "turnaround-restructuring",
    practiceLabel: "Corporate Turnaround & Restructuring",
  },
  {
    key: "cfo",
    role: "CFO",
    title: "Treasury Command, IFRS Architecture & Target Costing",
    mandate:
      "Transforming finance from backward-looking compliance into forward treasury and unit-margin governance.",
    priorities: [
      "13-week rolling direct cash-flow forecasting and covenant management",
      "IFRS reporting close acceleration and ERP chart-of-accounts redesign",
      "Activity-based and target costing across manufacturing & FMCG SKUs",
    ],
    practiceSlug: "cfo-financial-advisory",
    practiceLabel: "CFO Advisory & Financial Transformation",
  },
  {
    key: "coo",
    role: "COO",
    title: "Supply-Chain Velocity & Operational Margin Recovery",
    mandate:
      "Bridging shop-floor throughput, procurement discipline, and working-capital liberation.",
    priorities: [
      "Inventory (DIO) compression and S&OP demand-supply synchronization",
      "Plant bottleneck elimination and utility/energy cost-per-unit reduction",
      "Greenfield commissioning readiness from procurement to SOP rollout",
    ],
    practiceSlug: "turnaround-restructuring",
    practiceLabel: "Operational Turnaround",
  },
  {
    key: "cro",
    role: "CRO / Risk",
    title: "Internal Controls, Forensic Assurance & Trade Compliance",
    mandate:
      "Hardening enterprise controls against procurement leakage, financial crime, and statutory exposure.",
    priorities: [
      "ACFE-aligned fraud risk diagnostics and treasury payment controls",
      "Trade-based financial crime (TBFC) and cross-border LC compliance",
      "Risk-based internal audit architecture and ERM board reporting",
    ],
    practiceSlug: "governance-risk-compliance",
    practiceLabel: "Governance, Risk, Audit & Law",
  },
  {
    key: "board",
    role: "Board Director",
    title: "Fiduciary Oversight, Audit Committee Rigor & ISSB Governance",
    mandate:
      "Equipping boards and audit committees with independent financial, legal, and climate-risk scrutiny.",
    priorities: [
      "Independent review of capital-allocation, debt, and turnaround plans",
      "Audit committee charter upgrades and statutory compliance verification",
      "Board-level oversight of IFRS S1/S2 sustainability and net-zero pledges",
    ],
    practiceSlug: "governance-risk-compliance",
    practiceLabel: "Board & Governance Advisory",
  },
  {
    key: "ppp",
    role: "Public Sector / PPP",
    title: "Bankable Concessions, Fiscal Safeguards & Regulatory Readiness",
    mandate:
      "Structuring public-private infrastructure pipelines that balance fiscal discipline with institutional bankability.",
    priorities: [
      "PPP regulatory framework governance and project screening workflows",
      "Fiscal Commitment & Contingent Liability (FCCL) modeling",
      "Concession risk allocation and DFI-ready feasibility structuring",
    ],
    practiceSlug: "ppp-public-sector",
    practiceLabel: "PPP & Infrastructure Advisory",
  },
  {
    key: "pe",
    role: "Investor / PE Sponsor",
    title: "Deal Diligence, 100-Day Stabilization & Green Capital Uplift",
    mandate:
      "Protecting downside risk pre-acquisition and accelerating cash-flow governance post-close.",
    priorities: [
      "Quality of Earnings (QoE), working-capital peg, and legal/control diligence",
      "Interim CFO/CRO deployment for portfolio companies under margin stress",
      "ESG & climate transition roadmaps unlocking concessional DFI debt",
    ],
    practiceSlug: "ma-deal-advisory",
    practiceLabel: "M&A & Deal Advisory",
  },
];

export function CsuiteAgendaTabs() {
  const [activeKey, setActiveKey] = useState(CSUITE_AGENDAS[0].key);
  const current =
    CSUITE_AGENDAS.find((item) => item.key === activeKey) ?? CSUITE_AGENDAS[0];

  return (
    <div className="space-y-6">
      {/* Tab Strip */}
      <div
        className="flex flex-wrap gap-2 border-b border-[#0D1B2A]/12 pb-3"
        role="tablist"
        aria-label="C-Suite Executive Agenda Lenses"
      >
        {CSUITE_AGENDAS.map((item) => {
          const active = item.key === activeKey;
          return (
            <button
              key={item.key}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveKey(item.key)}
              className={`relative rounded-lg px-4 py-2 text-xs sm:text-sm font-semibold transition-colors ${
                active
                  ? "text-[#0D1B2A]"
                  : "text-[#4A5565] hover:text-[#0D1B2A] hover:bg-[#EFECE6]/70"
              }`}
            >
              {active && (
                <motion.span
                  layoutId="csuite-tab-indicator"
                  className="absolute inset-0 rounded-lg bg-[#FFFFFF] border border-[#A9844F]/50 shadow-sm -z-10"
                  transition={{ type: "spring", stiffness: 360, damping: 30 }}
                />
              )}
              {item.role}
            </button>
          );
        })}
      </div>

      {/* Active Lens Panel */}
      <motion.div
        key={current.key}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.28 }}
        className="rounded-2xl border border-[#0D1B2A]/10 bg-[#FFFFFF] p-6 sm:p-8 shadow-sm grid gap-6 lg:grid-cols-12 items-center"
      >
        <div className="lg:col-span-7 space-y-3">
          <span className="inline-block rounded-full bg-[#EFECE6] px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-[#1B4D4E]">
            {current.role} Agenda Lens
          </span>
          <h3 className="text-2xl sm:text-3xl font-serif text-[#0D1B2A]">
            {current.title}
          </h3>
          <p className="text-sm sm:text-base leading-relaxed text-[#4A5565]">
            {current.mandate}
          </p>
        </div>

        <div className="lg:col-span-5 rounded-xl bg-[#F8F7F4] border border-[#0D1B2A]/10 p-5 space-y-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#A9844F]">
            Core Mandate Deliverables
          </p>
          <ul className="space-y-2.5">
            {current.priorities.map((p) => (
              <li key={p} className="flex items-start gap-2.5 text-sm text-[#121821]">
                <CheckCircle2 className="h-4 w-4 text-[#1B4D4E] shrink-0 mt-0.5" />
                <span>{p}</span>
              </li>
            ))}
          </ul>
          <div className="pt-2 border-t border-[#0D1B2A]/10 flex flex-wrap items-center justify-between gap-2">
            <Link
              href={`/practices/${current.practiceSlug}`}
              className="text-xs font-semibold text-[#1B4D4E] hover:underline"
            >
              Explore {current.practiceLabel} →
            </Link>
            <Link
              href={`/contact?tab=rfp&practice=${current.practiceSlug}`}
              className="inline-flex items-center gap-1 rounded-md bg-[#0D1B2A] px-3 py-1.5 text-xs font-semibold text-[#F8F7F4] hover:bg-[#1B4D4E] transition-colors"
            >
              Discuss Mandate
              <ArrowUpRight className="h-3.5 w-3.5 text-[#A9844F]" />
            </Link>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
