"use client";

import { useEffect, useState } from "react";
import { Share2, Check } from "lucide-react";

export function ArticleProgressBar() {
  const [pct, setPct] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) return;
      setPct(Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="fixed top-[72px] left-0 right-0 z-40 h-0.5 bg-transparent">
      <div
        className="h-full bg-[#1B4D4E] transition-all duration-100"
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}

export function ShareBriefButtons({ title }: { title: string }) {
  const [copied, setCopied] = useState(false);

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-2">
      <button
        type="button"
        onClick={copyLink}
        className="inline-flex items-center gap-1.5 rounded-lg border border-[#0D1B2A]/15 bg-[#FFFFFF] px-3 py-1.5 text-xs font-semibold text-[#0D1B2A] hover:border-[#A9844F]"
      >
        {copied ? (
          <>
            <Check className="h-3.5 w-3.5 text-[#1B4D4E]" /> Link Copied
          </>
        ) : (
          <>
            <Share2 className="h-3.5 w-3.5 text-[#A9844F]" /> Share Briefing
          </>
        )}
      </button>
      <a
        href={`https://www.linkedin.com/feed/?shareActive=true&text=${encodeURIComponent(title)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="rounded-lg border border-[#0D1B2A]/15 bg-[#FFFFFF] px-3 py-1.5 text-xs font-semibold text-[#1B4D4E] hover:border-[#A9844F]"
      >
        Share on LinkedIn ↗
      </a>
    </div>
  );
}
