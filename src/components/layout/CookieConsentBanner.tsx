"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Shield, SlidersHorizontal, X } from "lucide-react";

const STORAGE_KEY = "lmg_cookie_consent_v1";

interface ConsentState {
  essential: true;
  analytics: boolean;
  updatedAt: string;
}

export function CookieConsentBanner() {
  const [visible, setVisible] = useState(false);
  const [showPrefs, setShowPrefs] = useState(false);
  const [analytics, setAnalytics] = useState(false);

  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (!saved) {
          setVisible(true);
        } else {
          const parsed = JSON.parse(saved) as ConsentState;
          setAnalytics(Boolean(parsed.analytics));
        }
      } catch {
        setVisible(true);
      }
    });

    const onOpenSettings = () => {
      setVisible(true);
      setShowPrefs(true);
    };
    window.addEventListener("lindenmark:open-cookies", onOpenSettings);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("lindenmark:open-cookies", onOpenSettings);
    };
  }, []);

  const persist = (allowAnalytics: boolean) => {
    const payload: ConsentState = {
      essential: true,
      analytics: allowAnalytics,
      updatedAt: new Date().toISOString(),
    };
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
      document.cookie = `lmg_consent=${allowAnalytics ? "all" : "essential"}; path=/; max-age=31536000; SameSite=Lax`;
    } catch {
      // ignore storage errors in restricted environments
    }
    setAnalytics(allowAnalytics);
    setVisible(false);
    setShowPrefs(false);
  };

  if (!visible) return null;

  return (
    <div
      className="fixed bottom-4 left-4 right-4 z-50 mx-auto max-w-5xl rounded-xl border border-[#A9844F]/40 bg-[#0D1B2A]/95 p-5 text-[#F8F7F4] shadow-2xl backdrop-blur-md"
      role="region"
      aria-label="Cookie and Privacy Preferences"
    >
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="space-y-1.5 max-w-2xl">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#A9844F]">
            <Shield className="h-3.5 w-3.5" />
            <span>Privacy & Cookie Governance</span>
          </div>
          <p className="text-xs sm:text-sm leading-relaxed text-[#EFECE6]/90">
            We use strictly necessary cookies for security, session integrity, and diagnostic
            continuity. Optional analytics remain disabled unless you opt in. See our{" "}
            <Link href="/cookie-policy" className="underline text-[#A9844F] hover:text-white">
              Cookie Policy
            </Link>{" "}
            and{" "}
            <Link href="/privacy-policy" className="underline text-[#A9844F] hover:text-white">
              Privacy Policy
            </Link>
            .
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => setShowPrefs((prev) => !prev)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#F8F7F4]/30 px-3.5 py-2 text-xs font-medium text-[#F8F7F4] hover:border-[#A9844F] transition-colors"
          >
            <SlidersHorizontal className="h-3.5 w-3.5" />
            Manage Preferences
          </button>
          <button
            type="button"
            onClick={() => persist(false)}
            className="rounded-lg border border-[#F8F7F4]/40 bg-[#16263A] px-3.5 py-2 text-xs font-semibold text-[#F8F7F4] hover:bg-[#1B4D4E] transition-colors"
          >
            Essential Only
          </button>
          <button
            type="button"
            onClick={() => persist(true)}
            className="rounded-lg border border-[#A9844F] bg-[#A9844F] px-3.5 py-2 text-xs font-semibold text-[#0D1B2A] hover:bg-[#bfa06e] transition-colors"
          >
            Accept All
          </button>
        </div>
      </div>

      {showPrefs && (
        <div className="mt-4 border-t border-white/15 pt-4 grid gap-3 sm:grid-cols-2">
          <div className="rounded-lg bg-[#16263A] p-3 border border-white/10">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-white">Strictly Necessary Cookies</span>
              <span className="text-[11px] uppercase tracking-wider text-[#A9844F]">
                Always Active
              </span>
            </div>
            <p className="mt-1 text-xs text-[#EFECE6]/75">
              Required for CSRF protection, rate-limiting, and confidential inquiry submission.
            </p>
          </div>
          <div className="rounded-lg bg-[#16263A] p-3 border border-white/10 flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-white">
                First-Party Performance Analytics
              </span>
              <label className="inline-flex items-center gap-2 text-xs cursor-pointer">
                <input
                  type="checkbox"
                  checked={analytics}
                  onChange={(e) => setAnalytics(e.target.checked)}
                  className="h-4 w-4 accent-[#A9844F]"
                />
                <span>{analytics ? "Enabled" : "Disabled"}</span>
              </label>
            </div>
            <div className="mt-2 flex items-center justify-between">
              <p className="text-xs text-[#EFECE6]/75">
                Helps measure readership of advisory briefings without cross-site tracking.
              </p>
              <button
                type="button"
                onClick={() => persist(analytics)}
                className="ml-3 shrink-0 rounded bg-[#1B4D4E] px-3 py-1 text-xs font-semibold text-white hover:bg-[#236263]"
              >
                Save Choice
              </button>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setVisible(false)}
            className="sm:hidden inline-flex items-center gap-1 text-xs text-[#EFECE6]/70"
          >
            <X className="h-3.5 w-3.5" /> Close
          </button>
        </div>
      )}
    </div>
  );
}
