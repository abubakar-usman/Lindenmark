"use client";

import { LegalShell } from "@/components/legal/LegalShell";
import { BRAND_CONFIG } from "@/config/brand";

export default function CookiePolicyPage() {
  return (
    <LegalShell
      title="Cookie Policy"
      subtitle="Transparent disclosure of essential security cookies and opt-in preference controls."
    >
      <div className="space-y-2">
        <h2 className="text-xl font-serif text-[#0D1B2A]">1. How We Use Cookies</h2>
        <p>
          {BRAND_CONFIG.name} restricts cookie usage to strictly necessary operational
          storage and, only where explicitly opted in by you, privacy-preserving first-party
          performance measurement.
        </p>
      </div>

      <div className="space-y-2">
        <h2 className="text-xl font-serif text-[#0D1B2A]">2. Cookie Categories</h2>
        <ul className="list-disc list-inside space-y-1.5 text-[#4A5565]">
          <li>
            <strong>Strictly Necessary (Always Active):</strong> Stores your consent choice (
            <code>lmg_consent</code>) and authenticated partner portal session tokens.
          </li>
          <li>
            <strong>Optional First-Party Analytics (Blocked by Default):</strong> Remains
            disabled unless you click <em>Accept All</em> or enable it under{" "}
            <em>Manage Preferences</em>.
          </li>
        </ul>
      </div>

      <div className="pt-2">
        <button
          type="button"
          onClick={() => window.dispatchEvent(new Event("lindenmark:open-cookies"))}
          className="rounded-lg bg-[#0D1B2A] px-5 py-2.5 text-xs font-semibold text-[#F8F7F4] hover:bg-[#1B4D4E]"
        >
          Open Cookie Preferences Manager
        </button>
      </div>
    </LegalShell>
  );
}
