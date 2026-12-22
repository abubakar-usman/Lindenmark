"use client";

import { useState, useMemo } from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import { Award, GraduationCap, ShieldAlert } from "lucide-react";

export interface RoleEntry {
  id: number;
  roleTitle: string;
  organization: string;
  period: string;
  badge: string;
  confidential: boolean;
  highlights: string[];
}

export interface EducationEntry {
  id: number;
  institution: string;
  program: string;
  period: string;
  tier: string;
  category: string;
}

export interface SkillEntry {
  name: string;
  total: number;
  displayTotal: string;
  eyCount: number;
}

export interface CertificationEntry {
  title: string;
  issuer: string;
  note: string;
}

export function LeadershipVault({
  roles,
  education,
  skills,
  certifications,
}: {
  roles: RoleEntry[];
  education: EducationEntry[];
  skills: SkillEntry[];
  certifications: CertificationEntry[];
}) {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = useMemo(
    () => [
      "All",
      ...Array.from(new Set(education.map((e) => e.category))),
    ],
    [education]
  );

  const filteredEdu = useMemo(
    () =>
      selectedCategory === "All"
        ? education
        : education.filter((e) => e.category === selectedCategory),
    [education, selectedCategory]
  );

  return (
    <div className="space-y-16">
      {/* Licenses & Memberships */}
      <section className="space-y-5">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#A9844F]">
          <Award className="h-4 w-4" />
          <span>Licenses, Memberships &amp; Core Credentials</span>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((cert) => (
            <div
              key={cert.title}
              className="rounded-xl border border-[#0D1B2A]/12 bg-[#FFFFFF] p-5 shadow-sm space-y-1.5"
            >
              <h3 className="text-base font-serif font-semibold text-[#0D1B2A]">
                {cert.title}
              </h3>
              <p className="text-xs font-semibold text-[#1B4D4E]">{cert.issuer}</p>
              <p className="text-xs text-[#4A5565]">{cert.note}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 6 Verified Roles Reverse Chronological Timeline */}
      <section className="space-y-6">
        <div>
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A9844F]">
            Verified Career History (All 6 Roles)
          </span>
          <h2 className="mt-1 text-3xl font-serif text-[#0D1B2A]">
            Executive, Big Four &amp; Regulatory Track Record
          </h2>
        </div>

        <div className="relative border-l-2 border-[#A9844F]/50 pl-6 space-y-6">
          {roles.map((role) => (
            <div
              key={role.id}
              className="relative rounded-2xl border border-[#0D1B2A]/12 bg-[#FFFFFF] p-6 shadow-sm"
            >
              <span
                className="absolute -left-[33px] top-6 h-4 w-4 rounded-full border-2 border-[#A9844F] bg-[#0D1B2A]"
                aria-hidden="true"
              />
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-wider ${
                    role.confidential
                      ? "bg-[#0D1B2A] text-[#A9844F]"
                      : "bg-[#EFECE6] text-[#1B4D4E]"
                  }`}
                >
                  {role.confidential && <ShieldAlert className="h-3 w-3" />}
                  {role.badge}
                </span>
                <span className="text-xs font-semibold text-[#4A5565] tabular-nums">
                  {role.period}
                </span>
              </div>
              <h3 className="mt-3 text-xl font-serif text-[#0D1B2A]">
                {role.roleTitle}
              </h3>
              <p className="mt-1 text-sm font-medium text-[#1B4D4E]">
                {role.organization}
              </p>
              <ul className="mt-3 space-y-1.5 text-sm text-[#4A5565] list-disc list-inside">
                {role.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Filterable 15-Program Education Vault */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#A9844F]">
              <GraduationCap className="h-4 w-4" />
              <span>15 Academic &amp; Executive Education Programs</span>
            </div>
            <h2 className="mt-1 text-3xl font-serif text-[#0D1B2A]">
              Credentials &amp; Education Vault
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                  selectedCategory === cat
                    ? "bg-[#0D1B2A] text-[#F8F7F4]"
                    : "bg-[#EFECE6] text-[#4A5565] hover:text-[#0D1B2A]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredEdu.map((edu) => (
            <div
              key={edu.id}
              className="rounded-xl border border-[#0D1B2A]/12 bg-[#FFFFFF] p-5 flex flex-col justify-between shadow-sm"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-[11px]">
                  <span
                    className={`rounded px-2 py-0.5 font-semibold uppercase tracking-wider ${
                      edu.tier.includes("Audit Track")
                        ? "bg-[#EFECE6] text-[#4A5565] border border-[#0D1B2A]/15"
                        : edu.tier.includes("Grade A")
                        ? "bg-[#1B4D4E] text-white"
                        : "bg-[#0D1B2A]/5 text-[#0D1B2A]"
                    }`}
                  >
                    {edu.tier}
                  </span>
                  <span className="text-[#4A5565] tabular-nums">{edu.period}</span>
                </div>
                <h3 className="mt-3 text-base font-serif font-semibold text-[#0D1B2A]">
                  {edu.program}
                </h3>
              </div>
              <p className="mt-3 pt-2 border-t border-[#0D1B2A]/10 text-xs font-medium text-[#1B4D4E]">
                {edu.institution}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 20 Verified Skills & Endorsements Matrix */}
      <section className="space-y-6">
        <div>
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A9844F]">
            Aggregate Peer Endorsements (Privacy-Compliant)
          </span>
          <h2 className="mt-1 text-3xl font-serif text-[#0D1B2A]">
            20 Verified Technical Competencies &amp; Big Four EY Endorsements
          </h2>
          <p className="mt-1 text-xs text-[#4A5565]">
            Aggregate endorsement counts shown only; individual endorser identities and portraits
            are never displayed.
          </p>
        </div>

        <div className="rounded-2xl border border-[#0D1B2A]/12 bg-[#FFFFFF] p-6 shadow-sm">
          <div className="h-[520px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={skills}
                layout="vertical"
                margin={{ top: 8, right: 32, left: 130, bottom: 8 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#EFECE6" />
                <XAxis type="number" tick={{ fontSize: 11, fill: "#4A5565" }} />
                <YAxis
                  type="category"
                  dataKey="name"
                  width={125}
                  tick={{ fontSize: 11, fill: "#0D1B2A" }}
                />
                <Tooltip
                  formatter={(value: number, name: string) => [
                    value,
                    name === "total" ? "Total Endorsements" : "EY Colleague Endorsements",
                  ]}
                />
                <Bar dataKey="total" name="total" fill="#1B4D4E" radius={[0, 4, 4, 0]} />
                <Bar dataKey="eyCount" name="eyCount" fill="#A9844F" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-2.5 pt-5 border-t border-[#0D1B2A]/10">
            {skills.map((s) => (
              <div
                key={s.name}
                className="rounded-lg bg-[#F8F7F4] border border-[#0D1B2A]/10 px-3 py-2"
              >
                <div className="flex items-center justify-between gap-1">
                  <span className="text-sm font-serif font-semibold text-[#0D1B2A] tabular-nums">
                    {s.displayTotal}
                  </span>
                  {s.eyCount > 0 && (
                    <span className="rounded bg-[#0D1B2A] px-1.5 py-0.5 text-[10px] font-semibold text-[#A9844F] tabular-nums">
                      {s.eyCount} EY
                    </span>
                  )}
                </div>
                <p className="mt-0.5 text-[11px] font-medium text-[#4A5565] truncate">
                  {s.name}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
