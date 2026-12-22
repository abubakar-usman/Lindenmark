"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { SafeImage } from "@/components/media/SafeImage";
import { formatDate } from "@/lib/utils";
import { Search, FileText } from "lucide-react";

export interface InsightCardItem {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  practiceSlug: string | null;
  coverImage: string;
  readTimeMin: number;
  authorName: string;
  publishedAt: string | Date | null;
}

const CATEGORIES = [
  "All",
  "Turnaround & Treasury",
  "ESG & Climate Finance",
  "PPP & Infrastructure",
  "M&A & Deal Advisory",
  "Governance & Risk",
  "CFO & Finance",
];

export function InsightsBrowser({
  initialItems,
  initialTotalPages,
}: {
  initialItems: InsightCardItem[];
  initialTotalPages: number;
}) {
  const [items, setItems] = useState<InsightCardItem[]>(initialItems);
  const [q, setQ] = useState("");
  const [category, setCategory] = useState("All");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(initialTotalPages);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        const params = new URLSearchParams({
          q,
          category,
          page: String(page),
          limit: "6",
        });
        const res = await fetch(`/api/insights?${params.toString()}`, {
          signal: controller.signal,
        });
        if (res.ok) {
          const data = await res.json();
          setItems(data.items);
          setTotalPages(data.totalPages);
        }
      } catch {
        // ignore abort
      } finally {
        setLoading(false);
      }
    }, 180);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [q, category, page]);

  return (
    <div className="space-y-8">
      {/* Search + Category Filter Chips */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="relative max-w-sm w-full">
          <Search className="absolute left-3.5 top-3 h-4 w-4 text-[#4A5565]" />
          <input
            type="search"
            value={q}
            onChange={(e) => {
              setPage(1);
              setQ(e.target.value);
            }}
            placeholder="Search briefings..."
            className="w-full rounded-lg border border-[#0D1B2A]/20 bg-[#FFFFFF] pl-10 pr-4 py-2.5 text-sm"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setPage(1);
                setCategory(cat);
              }}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                category === cat
                  ? "bg-[#0D1B2A] text-[#F8F7F4]"
                  : "bg-[#EFECE6] text-[#4A5565] hover:text-[#0D1B2A]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Results Grid */}
      {loading && items.length === 0 ? (
        <p className="text-sm text-[#4A5565]">Loading briefings...</p>
      ) : items.length === 0 ? (
        <div className="rounded-2xl border border-[#0D1B2A]/12 bg-[#FFFFFF] p-10 text-center space-y-2">
          <p className="text-lg font-serif text-[#0D1B2A]">
            No published briefings match your filter.
          </p>
          <button
            type="button"
            onClick={() => {
              setQ("");
              setCategory("All");
              setPage(1);
            }}
            className="text-xs font-semibold text-[#1B4D4E] underline"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {items.map((post) => (
            <Link
              key={post.id}
              href={`/insights/${post.slug}`}
              className="group rounded-2xl border border-[#0D1B2A]/12 bg-[#FFFFFF] overflow-hidden shadow-sm hover:border-[#A9844F] hover:shadow-md transition-all flex flex-col"
            >
              <div className="relative h-48 w-full bg-[#0D1B2A]">
                <SafeImage
                  src={post.coverImage}
                  alt={post.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider text-[#1B4D4E]">
                    <span>{post.category}</span>
                    <span className="text-[#4A5565] tabular-nums">
                      {post.readTimeMin} min
                    </span>
                  </div>
                  <h2 className="mt-2.5 text-xl font-serif text-[#0D1B2A] group-hover:text-[#1B4D4E] leading-snug">
                    {post.title}
                  </h2>
                  <p className="mt-2 text-sm text-[#4A5565] line-clamp-3">
                    {post.excerpt}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-[#0D1B2A]/10 flex items-center justify-between text-xs text-[#4A5565]">
                  <span className="tabular-nums">{formatDate(post.publishedAt)}</span>
                  <span className="inline-flex items-center gap-1 font-semibold text-[#1B4D4E]">
                    <FileText className="h-3.5 w-3.5" /> Read Brief
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2 pt-2">
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => setPage(p)}
              className={`h-9 w-9 rounded-lg text-xs font-semibold tabular-nums ${
                page === p
                  ? "bg-[#0D1B2A] text-white"
                  : "bg-[#FFFFFF] border border-[#0D1B2A]/15 text-[#0D1B2A]"
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
