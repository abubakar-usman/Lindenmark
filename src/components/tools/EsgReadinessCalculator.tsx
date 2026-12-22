"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  Tooltip,
} from "recharts";
import {
  ESG_QUESTIONS,
  calculateEsgReadiness,
  DIAGNOSTIC_DISCLAIMER,
  type EsgAnswerValue,
} from "@/lib/diagnostics";
import { ArrowUpRight, Save, CheckCircle2 } from "lucide-react";

const DEFAULT_ANSWERS: Record<string, EsgAnswerValue> = Object.fromEntries(
  ESG_QUESTIONS.map((q, i) => [q.id, i % 3 === 0 ? 2 : 1])
) as Record<string, EsgAnswerValue>;

export function EsgReadinessCalculator() {
  const [answers, setAnswers] = useState<Record<string, EsgAnswerValue>>(DEFAULT_ANSWERS);
  const [email, setEmail] = useState("");
  const [org, setOrg] = useState("");
  const [savedMsg, setSavedMsg] = useState("");
  const [saving, setSaving] = useState(false);

  const result = useMemo(() => calculateEsgReadiness(answers), [answers]);

  const setAnswer = (id: string, val: EsgAnswerValue) => {
    setAnswers((prev) => ({ ...prev, [id]: val }));
  };

  const handleSave = async () => {
    setSaving(true);
    setSavedMsg("");
    try {
      const res = await fetch("/api/diagnostics", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          toolType: "ESG_READINESS",
          email,
          organization: org,
          score: result.overallPercent,
          riskBand: result.readinessTier,
          inputs: answers,
          outputs: result,
        }),
      });
      if (res.ok) setSavedMsg("Readiness snapshot saved.");
    } finally {
      setSaving(false);
    }
  };

  const carrySummary = encodeURIComponent(
    `ESG & IFRS S1/S2 Readiness Check: Overall ${result.overallPercent}% (${result.readinessTier}). Priority gaps: ${result.topFixes[0]}`
  );

  return (
    <div className="space-y-8">
      <div className="grid gap-8 lg:grid-cols-12">
        {/* 12 Questions */}
        <div className="lg:col-span-7 space-y-4">
          {ESG_QUESTIONS.map((q, idx) => {
            const val = answers[q.id] ?? 0;
            return (
              <div
                key={q.id}
                className="rounded-xl border border-[#0D1B2A]/12 bg-[#FFFFFF] p-4 shadow-sm space-y-3"
              >
                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-semibold uppercase tracking-wider text-[#1B4D4E]">
                    {q.pillar}
                  </span>
                  <span className="text-[#4A5565] tabular-nums">Q{idx + 1} / 12</span>
                </div>
                <p className="text-sm font-medium text-[#0D1B2A]">{q.prompt}</p>
                <div className="flex gap-2">
                  {(
                    [
                      { label: "Yes (2)", value: 2 },
                      { label: "Partial (1)", value: 1 },
                      { label: "No (0)", value: 0 },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => setAnswer(q.id, opt.value)}
                      className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                        val === opt.value
                          ? "bg-[#0D1B2A] text-[#F8F7F4]"
                          : "bg-[#EFECE6] text-[#4A5565] hover:text-[#0D1B2A]"
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Radar & Summary */}
        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-2xl border border-[#0D1B2A]/12 bg-[#FFFFFF] p-6 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-[#4A5565]">IFRS S1/S2 Readiness Score</p>
                <p className="text-4xl font-serif font-semibold text-[#0D1B2A] tabular-nums">
                  {result.overallPercent}%
                </p>
              </div>
              <span className="rounded-full bg-[#1B4D4E] px-3.5 py-1 text-xs font-semibold text-white">
                {result.readinessTier}
              </span>
            </div>

            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart data={result.pillarScores}>
                  <PolarGrid stroke="#EFECE6" />
                  <PolarAngleAxis
                    dataKey="shortLabel"
                    tick={{ fontSize: 12, fill: "#0D1B2A" }}
                  />
                  <PolarRadiusAxis domain={[0, 100]} tick={{ fontSize: 10 }} />
                  <Tooltip />
                  <Radar
                    name="Readiness %"
                    dataKey="percent"
                    stroke="#1B4D4E"
                    fill="#A9844F"
                    fillOpacity={0.45}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="rounded-2xl bg-[#0D1B2A] text-[#F8F7F4] p-6 space-y-4">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#A9844F]">
              Top 3 Prioritized Remediation Actions
            </p>
            <ol className="space-y-2.5 text-sm text-[#EFECE6]/90 list-decimal list-inside">
              {result.topFixes.map((fix) => (
                <li key={fix}>{fix}</li>
              ))}
            </ol>

            <div className="pt-3 border-t border-white/15 space-y-2.5">
              <div className="grid gap-2 sm:grid-cols-2">
                <input
                  type="text"
                  placeholder="Organization (optional)"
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
                  {saving ? "Saving..." : "Save Result"}
                </button>
                <Link
                  href={`/contact?tab=rfp&practice=esg-climate-finance&summary=${carrySummary}`}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#A9844F] px-4 py-2 text-xs font-semibold text-[#0D1B2A] hover:bg-[#bfa06e]"
                >
                  Carry Result into ESG RFP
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
