"use client";

import { useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { BRAND_CONFIG, OPERATING_LOCATIONS } from "@/config/brand";
import {
  CheckCircle2,
  FileUp,
  Lock,
  MessageSquare,
  Briefcase,
  Mic,
  AlertCircle,
} from "lucide-react";

type TabType = "GENERAL" | "RFP" | "BOARD_SPEAKING";

const PRACTICES = [
  { slug: "", label: "Select Practice Area (Optional)" },
  { slug: "cfo-financial-advisory", label: "CFO Advisory & Financial Transformation" },
  { slug: "turnaround-restructuring", label: "Corporate Turnaround & Restructuring" },
  { slug: "ma-deal-advisory", label: "M&A & Deal Advisory" },
  { slug: "esg-climate-finance", label: "ESG, Sustainability & Climate Finance" },
  { slug: "ppp-public-sector", label: "PPP & Infrastructure Advisory" },
  { slug: "governance-risk-compliance", label: "Governance, Risk, Audit & Law" },
];

export function ContactPortalForm() {
  const searchParams = useSearchParams();
  const initialTabParam = searchParams.get("tab")?.toLowerCase();
  const initialTab: TabType =
    initialTabParam === "rfp"
      ? "RFP"
      : initialTabParam === "board"
      ? "BOARD_SPEAKING"
      : "GENERAL";
  const initialSummary = searchParams.get("summary");

  const initialRegionParam = searchParams.get("region")?.toLowerCase();
  const matchedLocation = OPERATING_LOCATIONS.find(
    (loc) =>
      loc.id === initialRegionParam ||
      loc.shortCode.toLowerCase() === initialRegionParam
  );

  const [tab, setTab] = useState<TabType>(initialTab);
  const [fullName, setFullName] = useState("");
  const [businessEmail, setBusinessEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [organization, setOrganization] = useState("");
  const [roleTitle, setRoleTitle] = useState("");
  const [countryRegion, setCountryRegion] = useState(
    matchedLocation ? matchedLocation.formValue : ""
  );
  const [practiceSlug, setPracticeSlug] = useState(
    () => searchParams.get("practice") || ""
  );
  const [urgency, setUrgency] = useState("Standard (2-4 weeks)");
  const [messageBrief, setMessageBrief] = useState(() =>
    initialSummary
      ? `Diagnostic Summary:\n${initialSummary}\n\nAdditional Context:\n`
      : ""
  );
  const [attachment, setAttachment] = useState<File | null>(null);
  const [privacyConsent, setPrivacyConsent] = useState(false);
  const [marketingOptIn, setMarketingOptIn] = useState(false);
  const [honeypot, setHoneypot] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (!privacyConsent) {
      setErrorMsg("Please confirm the Privacy & Confidentiality Notice before submitting.");
      return;
    }

    if (attachment && attachment.size > 10 * 1024 * 1024) {
      setErrorMsg("Attachment exceeds the 10 MB size limit.");
      return;
    }

    setSubmitting(true);
    try {
      const fd = new FormData();
      fd.append("inquiryType", tab);
      fd.append("fullName", fullName);
      fd.append("businessEmail", businessEmail);
      fd.append("phone", phone);
      fd.append("organization", organization);
      fd.append("roleTitle", roleTitle);
      fd.append("countryRegion", countryRegion);
      fd.append("practiceSlug", practiceSlug);
      fd.append("urgency", urgency);
      fd.append("messageBrief", messageBrief);
      fd.append("privacyConsent", String(privacyConsent));
      fd.append("marketingOptIn", String(marketingOptIn));
      fd.append("websiteHoneypot", honeypot);
      if (attachment) {
        fd.append("attachment", attachment);
      }

      const res = await fetch("/api/inquiries", {
        method: "POST",
        body: fd,
      });
      const json = await res.json();

      if (!res.ok) {
        setErrorMsg(
          json.error || "Please verify all required fields and try again."
        );
        return;
      }

      setSubmittedRef(json.referenceCode);
    } catch {
      setErrorMsg("Network error submitting your brief. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (submittedRef) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        className="rounded-2xl border border-[#A9844F] bg-[#FFFFFF] p-8 sm:p-10 shadow-lg space-y-6"
      >
        <div className="inline-flex items-center gap-2 rounded-full bg-[#1B4D4E] px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-white">
          <CheckCircle2 className="h-4 w-4 text-[#A9844F]" />
          <span>Submission Confirmed</span>
        </div>

        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#4A5565]">
            Tracked Mandate Reference Code
          </p>
          <p className="text-3xl sm:text-4xl font-serif font-semibold text-[#0D1B2A] tabular-nums">
            {submittedRef}
          </p>
        </div>

        <p className="text-sm sm:text-base leading-relaxed text-[#4A5565]">
          Your inquiry has been securely logged and routed to Founding Managing Partner{" "}
          <strong className="text-[#0D1B2A]">{BRAND_CONFIG.founder.name}</strong>. Please
          retain reference code <strong className="tabular-nums">{submittedRef}</strong> for
          NDA execution or follow-up correspondence.
        </p>

        <div className="flex flex-wrap gap-3 pt-2">
          <a
            href={BRAND_CONFIG.founder.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg bg-[#0D1B2A] px-5 py-2.5 text-xs font-semibold text-[#F8F7F4] hover:bg-[#1B4D4E]"
          >
            Connect on WhatsApp ({BRAND_CONFIG.contact.phoneDisplay})
          </a>
          <a
            href={BRAND_CONFIG.founder.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg border border-[#0D1B2A]/20 px-5 py-2.5 text-xs font-semibold text-[#0D1B2A] hover:border-[#A9844F]"
          >
            LinkedIn Profile
          </a>
          <button
            type="button"
            onClick={() => {
              setSubmittedRef(null);
              setMessageBrief("");
              setAttachment(null);
              setPrivacyConsent(false);
            }}
            className="text-xs font-semibold text-[#1B4D4E] underline ml-auto"
          >
            Submit Another Brief
          </button>
        </div>
      </motion.div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-[#0D1B2A]/12 bg-[#FFFFFF] p-6 sm:p-8 shadow-sm space-y-6"
    >
      {/* Tabs */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 border-b border-[#0D1B2A]/10 pb-5">
        {(
          [
            { key: "GENERAL", label: "General Inquiry", icon: MessageSquare },
            { key: "RFP", label: "Confidential Mandate / RFP", icon: Briefcase },
            { key: "BOARD_SPEAKING", label: "Board & Speaking", icon: Mic },
          ] as const
        ).map((item) => {
          const Icon = item.icon;
          const active = tab === item.key;
          return (
            <button
              key={item.key}
              type="button"
              onClick={() => setTab(item.key)}
              className={`flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-xs sm:text-sm font-semibold border transition-all ${
                active
                  ? "bg-[#0D1B2A] text-[#F8F7F4] border-[#0D1B2A]"
                  : "bg-[#F8F7F4] text-[#4A5565] border-[#0D1B2A]/10 hover:border-[#A9844F]"
              }`}
            >
              <Icon className={`h-4 w-4 ${active ? "text-[#A9844F]" : ""}`} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* Honeypot */}
      <input
        type="text"
        tabIndex={-1}
        autoComplete="off"
        value={honeypot}
        onChange={(e) => setHoneypot(e.target.value)}
        className="hidden"
        aria-hidden="true"
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="space-y-1 text-xs font-semibold text-[#0D1B2A]">
          <span>Full Name *</span>
          <input
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Jane Executive"
            className="w-full rounded-lg border border-[#0D1B2A]/20 bg-[#F8F7F4] px-3.5 py-2.5 text-sm"
          />
        </label>

        <label className="space-y-1 text-xs font-semibold text-[#0D1B2A]">
          <span>Business Email *</span>
          <input
            type="email"
            required
            value={businessEmail}
            onChange={(e) => setBusinessEmail(e.target.value)}
            placeholder="name@company.com"
            className="w-full rounded-lg border border-[#0D1B2A]/20 bg-[#F8F7F4] px-3.5 py-2.5 text-sm"
          />
        </label>

        <label className="space-y-1 text-xs font-semibold text-[#0D1B2A]">
          <span>Phone / WhatsApp</span>
          <input
            type="text"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+971 / +44 / +92 ..."
            className="w-full rounded-lg border border-[#0D1B2A]/20 bg-[#F8F7F4] px-3.5 py-2.5 text-sm"
          />
        </label>

        <label className="space-y-1 text-xs font-semibold text-[#0D1B2A]">
          <span>Organization *</span>
          <input
            type="text"
            required
            value={organization}
            onChange={(e) => setOrganization(e.target.value)}
            placeholder="Company / Authority / Fund"
            className="w-full rounded-lg border border-[#0D1B2A]/20 bg-[#F8F7F4] px-3.5 py-2.5 text-sm"
          />
        </label>

        <label className="space-y-1 text-xs font-semibold text-[#0D1B2A]">
          <span>Title / Role</span>
          <input
            type="text"
            value={roleTitle}
            onChange={(e) => setRoleTitle(e.target.value)}
            placeholder="CEO / CFO / Board Director"
            className="w-full rounded-lg border border-[#0D1B2A]/20 bg-[#F8F7F4] px-3.5 py-2.5 text-sm"
          />
        </label>

        <label className="space-y-1 text-xs font-semibold text-[#0D1B2A]">
          <span>Country / Region *</span>
          <select
            required
            value={countryRegion}
            onChange={(e) => setCountryRegion(e.target.value)}
            className="w-full rounded-lg border border-[#0D1B2A]/20 bg-[#F8F7F4] px-3.5 py-2.5 text-sm"
          >
            <option value="">Select Operating Country</option>
            {OPERATING_LOCATIONS.map((loc) => (
              <option key={loc.id} value={loc.formValue}>
                {loc.formValue}
              </option>
            ))}
          </select>
        </label>

        <label className="space-y-1 text-xs font-semibold text-[#0D1B2A]">
          <span>Practice Area</span>
          <select
            value={practiceSlug}
            onChange={(e) => setPracticeSlug(e.target.value)}
            className="w-full rounded-lg border border-[#0D1B2A]/20 bg-[#F8F7F4] px-3.5 py-2.5 text-sm"
          >
            {PRACTICES.map((p) => (
              <option key={p.slug} value={p.slug}>
                {p.label}
              </option>
            ))}
          </select>
        </label>

        <label className="space-y-1 text-xs font-semibold text-[#0D1B2A]">
          <span>Urgency / Timeline</span>
          <select
            value={urgency}
            onChange={(e) => setUrgency(e.target.value)}
            className="w-full rounded-lg border border-[#0D1B2A]/20 bg-[#F8F7F4] px-3.5 py-2.5 text-sm"
          >
            <option value="Immediate Liquidity / Crisis (<7 days)">
              Immediate Liquidity / Crisis (&lt;7 days)
            </option>
            <option value="Priority (1-2 weeks)">Priority (1–2 weeks)</option>
            <option value="Standard (2-4 weeks)">Standard (2–4 weeks)</option>
            <option value="Exploratory / Quarterly Planning">
              Exploratory / Quarterly Planning
            </option>
          </select>
        </label>
      </div>

      <label className="block space-y-1 text-xs font-semibold text-[#0D1B2A]">
        <span>Mandate Scope / Message Brief *</span>
        <textarea
          required
          rows={5}
          value={messageBrief}
          onChange={(e) => setMessageBrief(e.target.value)}
          placeholder="Outline the mandate objectives, entity structure, key dates, or governance questions (avoid transmitting unredacted bank credentials)."
          className="w-full rounded-lg border border-[#0D1B2A]/20 bg-[#F8F7F4] px-3.5 py-2.5 text-sm"
        />
      </label>

      {/* Private RFP Upload */}
      <div className="rounded-xl border border-dashed border-[#1B4D4E]/40 bg-[#F8F7F4] p-4 space-y-2">
        <div className="flex items-center justify-between gap-2">
          <label className="inline-flex items-center gap-2 text-xs font-semibold text-[#0D1B2A] cursor-pointer">
            <FileUp className="h-4 w-4 text-[#1B4D4E]" />
            <span>Optional RFP / Terms of Reference Attachment (Max 10 MB)</span>
            <input
              type="file"
              accept=".pdf,.doc,.docx,.xlsx,.pptx"
              onChange={(e) => setAttachment(e.target.files?.[0] ?? null)}
              className="sr-only"
            />
          </label>
          <span className="inline-flex items-center gap-1 text-[11px] text-[#1B4D4E] font-medium">
            <Lock className="h-3 w-3" /> Stored outside /public
          </span>
        </div>
        <p className="text-[11px] text-[#4A5565]">
          Accepted formats: .pdf, .doc, .docx, .xlsx, .pptx.{" "}
          {attachment && (
            <strong className="text-[#0D1B2A]">
              Selected: {attachment.name} ({Math.round(attachment.size / 1024)} KB)
            </strong>
          )}
        </p>
      </div>

      {/* Explicit Unchecked Consent Checkboxes */}
      <div className="space-y-2.5 pt-2">
        <label className="flex items-start gap-2.5 text-xs text-[#121821] cursor-pointer">
          <input
            type="checkbox"
            checked={privacyConsent}
            onChange={(e) => setPrivacyConsent(e.target.checked)}
            className="mt-0.5 h-4 w-4 accent-[#1B4D4E]"
          />
          <span>
            I accept the{" "}
            <Link href="/privacy-policy" className="underline text-[#1B4D4E] font-semibold">
              Privacy Policy
            </Link>{" "}
            and{" "}
            <Link
              href="/confidentiality-notice"
              className="underline text-[#1B4D4E] font-semibold"
            >
              Confidentiality Notice
            </Link>
            , and acknowledge that submitting this brief does not create a formal advisor-client
            relationship prior to NDA/engagement letter execution. *
          </span>
        </label>

        <label className="flex items-start gap-2.5 text-xs text-[#4A5565] cursor-pointer">
          <input
            type="checkbox"
            checked={marketingOptIn}
            onChange={(e) => setMarketingOptIn(e.target.checked)}
            className="mt-0.5 h-4 w-4 accent-[#1B4D4E]"
          />
          <span>
            Optional: Also subscribe me to quarterly executive briefings on turnaround, PPP, and
            climate finance.
          </span>
        </label>
      </div>

      {errorMsg && (
        <div className="flex items-center gap-2 rounded-lg border border-red-300 bg-red-50 px-4 py-3 text-xs font-medium text-red-900">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="w-full sm:w-auto rounded-lg bg-[#0D1B2A] px-7 py-3.5 text-sm font-semibold text-[#F8F7F4] hover:bg-[#1B4D4E] disabled:opacity-60 transition-colors"
      >
        {submitting ? "Encrypting & Logging Brief..." : "Submit Confidential Inquiry"}
      </button>
    </form>
  );
}
