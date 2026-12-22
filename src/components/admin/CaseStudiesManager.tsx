"use client";

import { useState } from "react";
import { safeJsonParse } from "@/lib/utils";
import { ShieldAlert, Plus, Trash2 } from "lucide-react";

export interface AdminCaseStudyItem {
  id: string;
  slug: string;
  title: string;
  sector: string;
  practiceSlug: string;
  confidentialFlag: boolean;
  challenge: string;
  intervention: string;
  metricsJson: string;
  status: string;
}

export function CaseStudiesManager({
  initialItems,
}: {
  initialItems: AdminCaseStudyItem[];
}) {
  const [items, setItems] = useState<AdminCaseStudyItem[]>(initialItems);
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [sector, setSector] = useState("FMCG & Manufacturing");
  const [practiceSlug, setPracticeSlug] = useState("turnaround-restructuring");
  const [challenge, setChallenge] = useState("");
  const [intervention, setIntervention] = useState("");
  const [metricLine, setMetricLine] = useState("");
  const [status, setStatus] = useState<"DRAFT" | "PUBLISHED">("DRAFT");

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/admin/case-studies", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title,
        slug,
        sector,
        practiceSlug,
        confidentialFlag: true,
        challenge,
        intervention,
        metrics: metricLine
          .split("\n")
          .map((s) => s.trim())
          .filter(Boolean),
        status,
      }),
    });
    if (res.ok) {
      const created = await res.json();
      setItems((prev) => [created, ...prev]);
      setTitle("");
      setSlug("");
      setChallenge("");
      setIntervention("");
      setMetricLine("");
    }
  };

  const toggleStatus = async (item: AdminCaseStudyItem) => {
    const next = item.status === "PUBLISHED" ? "DRAFT" : "PUBLISHED";
    const res = await fetch(`/api/admin/case-studies/${item.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: next }),
    });
    if (res.ok) {
      const updated = await res.json();
      setItems((prev) => prev.map((c) => (c.id === item.id ? updated : c)));
    }
  };

  const deleteItem = async (id: string) => {
    const res = await fetch(`/api/admin/case-studies/${id}`, {
      method: "DELETE",
    });
    if (res.ok) setItems((prev) => prev.filter((c) => c.id !== id));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-start gap-3 rounded-xl border border-[#A9844F]/50 bg-[#EFECE6] p-4 text-xs text-[#0D1B2A]">
        <ShieldAlert className="h-4 w-4 text-[#A9844F] shrink-0 mt-0.5" />
        <p>
          <strong>Zero-Hallucination &amp; Confidentiality Rule:</strong> Never publish
          unverified financial figures or confidential employer/client names without written
          client clearance. Keep unapproved briefs in <strong>DRAFT</strong> status.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        <form
          onSubmit={handleCreate}
          className="lg:col-span-5 rounded-2xl border border-[#0D1B2A]/12 bg-[#FFFFFF] p-6 shadow-sm space-y-3"
        >
          <h2 className="text-xl font-serif text-[#0D1B2A]">Add Case Study Brief</h2>
          <input
            type="text"
            required
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full rounded-lg border border-[#0D1B2A]/20 bg-[#F8F7F4] px-3 py-2 text-sm"
          />
          <input
            type="text"
            required
            placeholder="slug-lowercase"
            value={slug}
            onChange={(e) => setSlug(e.target.value)}
            className="w-full rounded-lg border border-[#0D1B2A]/20 bg-[#F8F7F4] px-3 py-2 text-sm"
          />
          <input
            type="text"
            required
            placeholder="Sector"
            value={sector}
            onChange={(e) => setSector(e.target.value)}
            className="w-full rounded-lg border border-[#0D1B2A]/20 bg-[#F8F7F4] px-3 py-2 text-sm"
          />
          <select
            value={practiceSlug}
            onChange={(e) => setPracticeSlug(e.target.value)}
            className="w-full rounded-lg border border-[#0D1B2A]/20 bg-[#F8F7F4] px-3 py-2 text-sm"
          >
            <option value="turnaround-restructuring">Corporate Turnaround &amp; Restructuring</option>
            <option value="cfo-financial-advisory">CFO Advisory &amp; Finance</option>
            <option value="ma-deal-advisory">M&amp;A &amp; Deal Advisory</option>
            <option value="esg-climate-finance">ESG &amp; Climate Finance</option>
            <option value="ppp-public-sector">PPP &amp; Infrastructure</option>
            <option value="governance-risk-compliance">Governance, Risk &amp; Law</option>
          </select>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value as "DRAFT" | "PUBLISHED")}
            className="w-full rounded-lg border border-[#0D1B2A]/20 bg-[#F8F7F4] px-3 py-2 text-sm"
          >
            <option value="DRAFT">DRAFT (Private)</option>
            <option value="PUBLISHED">PUBLISHED (Client-Cleared)</option>
          </select>
          <textarea
            rows={3}
            required
            placeholder="Challenge summary..."
            value={challenge}
            onChange={(e) => setChallenge(e.target.value)}
            className="w-full rounded-lg border border-[#0D1B2A]/20 bg-[#F8F7F4] px-3 py-2 text-sm"
          />
          <textarea
            rows={3}
            required
            placeholder="Intervention summary..."
            value={intervention}
            onChange={(e) => setIntervention(e.target.value)}
            className="w-full rounded-lg border border-[#0D1B2A]/20 bg-[#F8F7F4] px-3 py-2 text-sm"
          />
          <textarea
            rows={2}
            required
            placeholder="Verified metrics (one per line)..."
            value={metricLine}
            onChange={(e) => setMetricLine(e.target.value)}
            className="w-full rounded-lg border border-[#0D1B2A]/20 bg-[#F8F7F4] px-3 py-2 text-sm"
          />
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#0D1B2A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1B4D4E]"
          >
            <Plus className="h-4 w-4 text-[#A9844F]" /> Save Case Study
          </button>
        </form>

        <div className="lg:col-span-7 space-y-4">
          {items.map((cs) => {
            const metrics = safeJsonParse<string[]>(cs.metricsJson, []);
            return (
              <div
                key={cs.id}
                className="rounded-xl border border-[#0D1B2A]/12 bg-[#FFFFFF] p-5 shadow-xs space-y-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`rounded px-2.5 py-0.5 text-[11px] font-semibold uppercase ${
                      cs.status === "PUBLISHED"
                        ? "bg-[#1B4D4E] text-white"
                        : "bg-[#EFECE6] text-[#4A5565]"
                    }`}
                  >
                    {cs.status}
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => toggleStatus(cs)}
                      className="rounded border border-[#0D1B2A]/20 px-2.5 py-1 text-xs font-semibold hover:border-[#A9844F]"
                    >
                      {cs.status === "PUBLISHED" ? "Revert to Draft" : "Publish"}
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteItem(cs.id)}
                      className="rounded p-1 text-red-700 hover:bg-red-50"
                      aria-label="Delete case study"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
                <h3 className="text-lg font-serif text-[#0D1B2A]">{cs.title}</h3>
                <p className="text-xs text-[#4A5565]">{cs.challenge}</p>
                <ul className="text-xs text-[#1B4D4E] space-y-1">
                  {metrics.map((m) => (
                    <li key={m}>• {m}</li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
