"use client";

import Link from "next/link";
import { ResponsiveContainer, AreaChart, Area } from "recharts";
import { ArrowRight, Calculator, ShieldAlert, Landmark } from "lucide-react";

const CARDS = [
  {
    title: "Cash Runway & Working Capital Diagnostic",
    href: "/tools/cash-runway-diagnostic",
    tag: "Treasury & Turnaround",
    desc: "Compute Cash Conversion Cycle (DSO + DIO - DPO), weekly cash burn, and runway risk band.",
    icon: Calculator,
    stroke: "#1B4D4E",
    data: [{ v: 82 }, { v: 74 }, { v: 63 }, { v: 55 }, { v: 46 }, { v: 38 }],
  },
  {
    title: "ESG & IFRS S1/S2 Readiness Self-Check",
    href: "/tools/esg-readiness-check",
    tag: "Climate Finance",
    desc: "12-question maturity check across Governance, Strategy, Metrics, and Assurance readiness.",
    icon: ShieldAlert,
    stroke: "#A9844F",
    data: [{ v: 25 }, { v: 38 }, { v: 52 }, { v: 64 }, { v: 78 }, { v: 88 }],
  },
  {
    title: "PPP Project Bankability Pre-Screen",
    href: "/tools/ppp-bankability-screen",
    tag: "Infrastructure & Public Sector",
    desc: "Weighted 0–100 feasibility, revenue certainty, risk allocation, and DFI resilience pre-screen.",
    icon: Landmark,
    stroke: "#0D1B2A",
    data: [{ v: 40 }, { v: 48 }, { v: 61 }, { v: 69 }, { v: 77 }, { v: 84 }],
  },
];

export function DiagnosticsPromo() {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {CARDS.map((c) => {
        const Icon = c.icon;
        return (
          <Link
            key={c.href}
            href={c.href}
            className="group rounded-2xl border border-[#0D1B2A]/12 bg-[#FFFFFF] p-6 shadow-sm hover:border-[#A9844F] hover:shadow-md transition-all flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-[#EFECE6] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#1B4D4E]">
                  {c.tag}
                </span>
                <Icon className="h-5 w-5 text-[#A9844F]" />
              </div>
              <h3 className="mt-4 text-xl font-serif text-[#0D1B2A] group-hover:text-[#1B4D4E] transition-colors">
                {c.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#4A5565]">{c.desc}</p>
            </div>

            <div className="mt-5">
              <div className="h-14 w-full opacity-80">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={c.data}>
                    <Area
                      type="monotone"
                      dataKey="v"
                      stroke={c.stroke}
                      strokeWidth={2}
                      fill={c.stroke}
                      fillOpacity={0.12}
                      isAnimationActive={false}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
              <div className="mt-3 flex items-center justify-between border-t border-[#0D1B2A]/10 pt-3 text-xs font-semibold text-[#1B4D4E]">
                <span>Launch Diagnostic</span>
                <ArrowRight className="h-4 w-4 text-[#A9844F] group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </Link>
        );
      })}
    </div>
  );
}
