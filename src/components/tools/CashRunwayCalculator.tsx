"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import {
  calculateCashRunway,
  DIAGNOSTIC_DISCLAIMER,
  type CashRunwayInput,
} from "@/lib/diagnostics";
import { ArrowUpRight, Save, CheckCircle2 } from "lucide-react";

const INITIAL: CashRunwayInput = {
  cashOnHand: 420000,
  monthlyOutflows: 210000,
  monthlyCollections: 145000,
  dso: 62,
  dio: 48,
  dpo: 35,
  monthlyDebtService: 25000,
};

const BAND_COLORS: Record<string, string> = {
  Critical: "bg-red-100 text-red-900 border-red-300",
  Tight: "bg-amber-100 text-amber-900 border-amber-300",
  Watch: "bg-yellow-50 text-yellow-900 border-yellow-300",
  Resilient: "bg-emerald-100 text-emerald-900 border-emerald-300",
};

export function CashRunwayCalculator() {
  const [inputs, setInputs] = useState<CashRunwayInput>(INITIAL);
  const [email, setEmail] = useState("");
  const [org, setOrg] = useState("");
  const [savedMsg, setSavedMsg] = useState("");
  const [saving, setSaving] = useState(false);

  const result = useMemo(() => calculateCashRunway(inputs), [inputs]);

  const updateNum = (field: keyof CashRunwayInput, val: string) => {
    const num = Number(val);
    setInputs((prev) => ({
      ...prev,
      [field]: Number.isFinite(num) ? Math.max(0, num) : 0,
    }));
  };

  const handleSave = async () => {
    setSaving(true);
    setSavedMsg("");
    try {
      const res = await fetch("/api/diagnostics", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          toolType: "CASH_RUNWAY",
          email,
          organization: org,
          score: result.runwayMonths ?? 24,
          riskBand: result.riskBand,
          inputs,
          outputs: result,
        }),
      });
      if (res.ok) {
        setSavedMsg("Snapshot saved securely.");
      }
    } finally {
      setSaving(false);
    }
  };

  const carrySummary = encodeURIComponent(
    `Cash Runway Diagnostic: CCC ${result.cccDays} days | Net Monthly Burn ${result.netMonthlyBurn} | Runway ${
      result.runwayMonths === null ? "Cash-Positive" : `${result.runwayMonths} months`
    } | Risk Band: ${result.riskBand}`
  );

  return (
    <div className="space-y-8">
      <div className="grid gap-8 lg:grid-cols-12">
        {/* Inputs Panel */}
        <div className="lg:col-span-5 rounded-2xl border border-[#0D1B2A]/12 bg-[#FFFFFF] p-6 shadow-sm space-y-4">
          <h2 className="text-xl font-serif text-[#0D1B2A]">
            Liquidity &amp; Working Capital Inputs
          </h2>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="space-y-1 text-xs font-semibold text-[#0D1B2A]">
              <span>Cash on Hand ($ / Local Unit)</span>
              <input
                type="number"
                value={inputs.cashOnHand}
                onChange={(e) => updateNum("cashOnHand", e.target.value)}
                className="w-full rounded-lg border border-[#0D1B2A]/20 bg-[#F8F7F4] px-3 py-2 text-sm tabular-nums"
              />
            </label>
            <label className="space-y-1 text-xs font-semibold text-[#0D1B2A]">
              <span>Monthly Operating Outflows</span>
              <input
                type="number"
                value={inputs.monthlyOutflows}
                onChange={(e) => updateNum("monthlyOutflows", e.target.value)}
                className="w-full rounded-lg border border-[#0D1B2A]/20 bg-[#F8F7F4] px-3 py-2 text-sm tabular-nums"
              />
            </label>
            <label className="space-y-1 text-xs font-semibold text-[#0D1B2A]">
              <span>Monthly Cash Collections</span>
              <input
                type="number"
                value={inputs.monthlyCollections}
                onChange={(e) => updateNum("monthlyCollections", e.target.value)}
                className="w-full rounded-lg border border-[#0D1B2A]/20 bg-[#F8F7F4] px-3 py-2 text-sm tabular-nums"
              />
            </label>
            <label className="space-y-1 text-xs font-semibold text-[#0D1B2A]">
              <span>Monthly Debt Service</span>
              <input
                type="number"
                value={inputs.monthlyDebtService}
                onChange={(e) => updateNum("monthlyDebtService", e.target.value)}
                className="w-full rounded-lg border border-[#0D1B2A]/20 bg-[#F8F7F4] px-3 py-2 text-sm tabular-nums"
              />
            </label>
            <label className="space-y-1 text-xs font-semibold text-[#0D1B2A]">
              <span>DSO (Receivable Days)</span>
              <input
                type="number"
                value={inputs.dso}
                onChange={(e) => updateNum("dso", e.target.value)}
                className="w-full rounded-lg border border-[#0D1B2A]/20 bg-[#F8F7F4] px-3 py-2 text-sm tabular-nums"
              />
            </label>
            <label className="space-y-1 text-xs font-semibold text-[#0D1B2A]">
              <span>DIO (Inventory Days)</span>
              <input
                type="number"
                value={inputs.dio}
                onChange={(e) => updateNum("dio", e.target.value)}
                className="w-full rounded-lg border border-[#0D1B2A]/20 bg-[#F8F7F4] px-3 py-2 text-sm tabular-nums"
              />
            </label>
            <label className="space-y-1 text-xs font-semibold text-[#0D1B2A] sm:col-span-2">
              <span>DPO (Payable Days)</span>
              <input
                type="number"
                value={inputs.dpo}
                onChange={(e) => updateNum("dpo", e.target.value)}
                className="w-full rounded-lg border border-[#0D1B2A]/20 bg-[#F8F7F4] px-3 py-2 text-sm tabular-nums"
              />
            </label>
          </div>

          {/* Optional Snapshot Save */}
          <div className="pt-4 border-t border-[#0D1B2A]/10 space-y-2.5">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#A9844F]">
              Optional Snapshot Save
            </p>
            <div className="grid gap-2 sm:grid-cols-2">
              <input
                type="text"
                placeholder="Organization (optional)"
                value={org}
                onChange={(e) => setOrg(e.target.value)}
                className="rounded-lg border border-[#0D1B2A]/15 bg-[#F8F7F4] px-3 py-2 text-xs"
              />
              <input
                type="email"
                placeholder="Email (optional)"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="rounded-lg border border-[#0D1B2A]/15 bg-[#F8F7F4] px-3 py-2 text-xs"
              />
            </div>
            <button
              type="button"
              onClick={handleSave}
              disabled={saving}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#1B4D4E] px-3.5 py-2 text-xs font-semibold text-[#1B4D4E] hover:bg-[#1B4D4E] hover:text-white transition-colors"
            >
              <Save className="h-3.5 w-3.5" />
              {saving ? "Saving..." : "Save Diagnostic Snapshot"}
            </button>
            {savedMsg && (
              <p className="inline-flex items-center gap-1 text-xs text-[#1B4D4E] ml-3">
                <CheckCircle2 className="h-3.5 w-3.5" /> {savedMsg}
              </p>
            )}
          </div>
        </div>

        {/* Outputs & Chart */}
        <div className="lg:col-span-7 space-y-6">
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-xl border border-[#0D1B2A]/12 bg-[#FFFFFF] p-5">
              <p className="text-xs text-[#4A5565]">Runway &amp; Risk Band</p>
              <p className="mt-1 text-3xl font-serif text-[#0D1B2A] tabular-nums">
                {result.runwayMonths === null ? "Cash+" : `${result.runwayMonths} mo`}
              </p>
              <span
                className={`mt-2 inline-block rounded border px-2 py-0.5 text-[11px] font-semibold ${
                  BAND_COLORS[result.riskBand]
                }`}
              >
                {result.riskBand}
              </span>
            </div>

            <div className="rounded-xl border border-[#0D1B2A]/12 bg-[#FFFFFF] p-5">
              <p className="text-xs text-[#4A5565]">Cash Conversion Cycle</p>
              <p className="mt-1 text-3xl font-serif text-[#0D1B2A] tabular-nums">
                {result.cccDays}d
              </p>
              <p className="mt-2 text-[11px] text-[#4A5565]">DSO + DIO − DPO</p>
            </div>

            <div className="rounded-xl border border-[#0D1B2A]/12 bg-[#FFFFFF] p-5">
              <p className="text-xs text-[#4A5565]">Net Monthly Burn</p>
              <p className="mt-1 text-3xl font-serif text-[#0D1B2A] tabular-nums">
                {result.netMonthlyBurn.toLocaleString()}
              </p>
              <p className="mt-2 text-[11px] text-[#4A5565] tabular-nums">
                Weekly: {result.weeklyBurn.toLocaleString()}
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-[#0D1B2A]/12 bg-[#FFFFFF] p-6 shadow-sm space-y-3">
            <h3 className="text-lg font-serif text-[#0D1B2A]">
              6-Month Cash Balance Projection
            </h3>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={result.projections}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#EFECE6" />
                  <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#0D1B2A" }} />
                  <YAxis tick={{ fontSize: 11, fill: "#4A5565" }} />
                  <Tooltip />
                  <Bar
                    dataKey="cashBalance"
                    name="Projected Cash"
                    fill="#1B4D4E"
                    radius={[4, 4, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="rounded-2xl bg-[#0D1B2A] text-[#F8F7F4] p-6 space-y-4">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#A9844F]">
              Immediate Governance Actions
            </p>
            <p className="text-sm text-[#EFECE6]/90">{result.workingCapitalGapNote}</p>
            <ul className="space-y-2 text-sm text-[#EFECE6]/85">
              {result.recommendations.map((rec) => (
                <li key={rec}>• {rec}</li>
              ))}
            </ul>
            <div className="pt-2">
              <Link
                href={`/contact?tab=rfp&practice=turnaround-restructuring&summary=${carrySummary}`}
                className="inline-flex items-center gap-2 rounded-lg bg-[#A9844F] px-5 py-2.5 text-xs font-semibold text-[#0D1B2A] hover:bg-[#bfa06e]"
              >
                Carry Diagnostic into Turnaround RFP
                <ArrowUpRight className="h-4 w-4" />
              </Link>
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
