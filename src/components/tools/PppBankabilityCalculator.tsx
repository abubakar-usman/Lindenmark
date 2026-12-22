"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ResponsiveContainer,
  RadialBarChart,
  RadialBar,
  PolarAngleAxis,
} from "recharts";
import {
  calculatePppBankability,
  DIAGNOSTIC_DISCLAIMER,
  type PppBankabilityInput,
} from "@/lib/diagnostics";
import { ArrowUpRight, Save, CheckCircle2 } from "lucide-react";

const INITIAL: PppBankabilityInput = {
  sector: "Transport & Logistics",
  capexMillionUsd: 140,
  feasibilityMaturity: 70,
  revenueCertainty: 65,
  riskAllocationClarity: 55,
  regulatoryLandReadiness: 60,
  fxClimateResilience: 50,
};

export function PppBankabilityCalculator() {
  const [inputs, setInputs] = useState<PppBankabilityInput>(INITIAL);
  const [email, setEmail] = useState("");
  const [org, setOrg] = useState("");
  const [savedMsg, setSavedMsg] = useState("");
  const [saving, setSaving] = useState(false);

  const result = useMemo(() => calculatePppBankability(inputs), [inputs]);

  const handleSave = async () => {
    setSaving(true);
    setSavedMsg("");
    try {
      const res = await fetch("/api/diagnostics", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          toolType: "PPP_BANKABILITY",
          email,
          organization: org,
          score: result.score,
          riskBand: result.band,
          inputs,
          outputs: result,
        }),
      });
      if (res.ok) setSavedMsg("Pre-screen saved.");
    } finally {
      setSaving(false);
    }
  };

  const carrySummary = encodeURIComponent(
    `PPP Bankability Pre-Screen (${inputs.sector}, $${inputs.capexMillionUsd}M CAPEX): Score ${result.score}/100 (${result.band}). Recommended Phase: ${result.nextPhase}`
  );

  const sliders: Array<{ key: keyof PppBankabilityInput; label: string }> = [
    { key: "feasibilityMaturity", label: "Feasibility & Demand Study Maturity (25%)" },
    { key: "revenueCertainty", label: "Revenue / Tariff / Availability Certainty (25%)" },
    { key: "riskAllocationClarity", label: "Concession Risk Allocation Balance (20%)" },
    { key: "regulatoryLandReadiness", label: "Regulatory, Statutory & Land Clearances (15%)" },
    { key: "fxClimateResilience", label: "FX Hedging & Climate-Resilient Design (15%)" },
  ];

  return (
    <div className="space-y-8">
      <div className="grid gap-8 lg:grid-cols-12">
        {/* Inputs */}
        <div className="lg:col-span-6 rounded-2xl border border-[#0D1B2A]/12 bg-[#FFFFFF] p-6 shadow-sm space-y-5">
          <h2 className="text-xl font-serif text-[#0D1B2A]">
            Project Parameters &amp; Readiness Scores (0–100)
          </h2>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="space-y-1 text-xs font-semibold text-[#0D1B2A]">
              <span>Infrastructure Sector</span>
              <select
                value={inputs.sector}
                onChange={(e) =>
                  setInputs((p) => ({
                    ...p,
                    sector: e.target.value as PppBankabilityInput["sector"],
                  }))
                }
                className="w-full rounded-lg border border-[#0D1B2A]/20 bg-[#F8F7F4] px-3 py-2 text-sm"
              >
                <option value="Transport & Logistics">Transport &amp; Logistics</option>
                <option value="Energy & Renewables">Energy &amp; Renewables</option>
                <option value="Water & Waste">Water &amp; Waste</option>
                <option value="Social / Health / Education">
                  Social / Health / Education
                </option>
                <option value="Urban / Digital">Urban / Digital</option>
              </select>
            </label>

            <label className="space-y-1 text-xs font-semibold text-[#0D1B2A]">
              <span>Estimated CAPEX (USD Millions)</span>
              <input
                type="number"
                value={inputs.capexMillionUsd}
                onChange={(e) =>
                  setInputs((p) => ({
                    ...p,
                    capexMillionUsd: Math.max(1, Number(e.target.value) || 0),
                  }))
                }
                className="w-full rounded-lg border border-[#0D1B2A]/20 bg-[#F8F7F4] px-3 py-2 text-sm tabular-nums"
              />
            </label>
          </div>

          <div className="space-y-4">
            {sliders.map((s) => {
              const val = Number(inputs[s.key]);
              return (
                <div key={s.key} className="space-y-1.5">
                  <div className="flex justify-between text-xs font-semibold text-[#0D1B2A]">
                    <span>{s.label}</span>
                    <span className="tabular-nums text-[#1B4D4E]">{val} / 100</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={val}
                    onChange={(e) =>
                      setInputs((p) => ({ ...p, [s.key]: Number(e.target.value) }))
                    }
                    className="w-full accent-[#1B4D4E]"
                  />
                </div>
              );
            })}
          </div>
        </div>

        {/* Radial Gauge & Output */}
        <div className="lg:col-span-6 space-y-6">
          <div className="rounded-2xl border border-[#0D1B2A]/12 bg-[#FFFFFF] p-6 shadow-sm flex flex-col sm:flex-row items-center gap-6">
            <div className="relative h-48 w-48 shrink-0">
              <ResponsiveContainer width="100%" height="100%">
                <RadialBarChart
                  innerRadius="70%"
                  outerRadius="100%"
                  data={[{ name: "Score", value: result.score, fill: "#1B4D4E" }]}
                  startAngle={180}
                  endAngle={0}
                >
                  <PolarAngleAxis type="number" domain={[0, 100]} tick={false} />
                  <RadialBar background dataKey="value" cornerRadius={8} />
                </RadialBarChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center pt-6">
                <span className="text-4xl font-serif font-semibold text-[#0D1B2A] tabular-nums">
                  {result.score}
                </span>
                <span className="text-[11px] text-[#4A5565]">/ 100</span>
              </div>
            </div>

            <div className="space-y-2">
              <span className="inline-block rounded-full bg-[#EFECE6] px-3 py-1 text-xs font-semibold text-[#1B4D4E]">
                {result.band}
              </span>
              <h3 className="text-xl font-serif text-[#0D1B2A]">
                Next Structuring Phase
              </h3>
              <p className="text-sm text-[#4A5565]">{result.nextPhase}</p>
            </div>
          </div>

          <div className="rounded-2xl bg-[#0D1B2A] text-[#F8F7F4] p-6 space-y-4">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#A9844F]">
              Identified Bankability Blockers
            </p>
            <ul className="space-y-2 text-sm text-[#EFECE6]/90">
              {result.blockers.map((b) => (
                <li key={b}>• {b}</li>
              ))}
            </ul>

            <div className="pt-3 border-t border-white/15 space-y-2.5">
              <div className="grid gap-2 sm:grid-cols-2">
                <input
                  type="text"
                  placeholder="Authority / Sponsor (optional)"
                  value={org}
                  onChange={(e) => setOrg(e.target.value)}
                  className="rounded-lg bg-[#16263A] border border-white/15 px-3 py-2 text-xs text-white"
                />
                <input
                  type="email"
                  placeholder="Email (optional)"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="rounded-lg bg-[#16263A] border border-white/15 px-3 py-2 text-xs text-white"
                />
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={handleSave}
                  disabled={saving}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/25 px-3.5 py-2 text-xs font-semibold text-white hover:border-[#A9844F]"
                >
                  <Save className="h-3.5 w-3.5" />
                  {saving ? "Saving..." : "Save Screen"}
                </button>
                <Link
                  href={`/contact?tab=rfp&practice=ppp-public-sector&summary=${carrySummary}`}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#A9844F] px-4 py-2 text-xs font-semibold text-[#0D1B2A] hover:bg-[#bfa06e]"
                >
                  Carry Result into PPP RFP
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
              {savedMsg && (
                <p className="inline-flex items-center gap-1 text-xs text-[#A9844F]">
                  <CheckCircle2 className="h-3.5 w-3.5" /> {savedMsg}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      <p className="rounded-xl border border-[#0D1B2A]/12 bg-[#EFECE6] px-5 py-3 text-xs text-[#4A5565]">
        <strong>Disclaimer:</strong> {DIAGNOSTIC_DISCLAIMER}
      </p>
    </div>
  );
}
