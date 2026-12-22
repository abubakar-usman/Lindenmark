"use client";

import { useState } from "react";
import ReactMarkdown from "react-markdown";
import rehypeSanitize from "rehype-sanitize";
import { Plus, Trash2, Eye, Edit3 } from "lucide-react";

export interface AdminInsightItem {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  contentMd: string;
  category: string;
  practiceSlug: string | null;
  coverImage: string;
  readTimeMin: number;
  trendingRank: number | null;
  status: string;
  authorName: string;
}

export function InsightsManager({
  initialItems,
}: {
  initialItems: AdminInsightItem[];
}) {
  const [items, setItems] = useState<AdminInsightItem[]>(initialItems);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [preview, setPreview] = useState(false);

  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [excerpt, setExcerpt] = useState("");
  const [category, setCategory] = useState("Turnaround & Treasury");
  const [practiceSlug, setPracticeSlug] = useState("turnaround-restructuring");
  const [coverImage, setCoverImage] = useState("/insights/cash-governance.webp");
  const [readTimeMin, setReadTimeMin] = useState(6);
  const [trendingRank, setTrendingRank] = useState<string>("");
  const [status, setStatus] = useState<"DRAFT" | "PUBLISHED">("DRAFT");
  const [contentMd, setContentMd] = useState("## Executive Overview\n\nEnter briefing analysis...");
  const [error, setError] = useState("");

  const resetForm = () => {
    setEditingId(null);
    setTitle("");
    setSlug("");
    setExcerpt("");
    setCategory("Turnaround & Treasury");
    setPracticeSlug("turnaround-restructuring");
    setCoverImage("/insights/cash-governance.webp");
    setReadTimeMin(6);
    setTrendingRank("");
    setStatus("DRAFT");
    setContentMd("## Executive Overview\n\nEnter briefing analysis...");
    setError("");
  };

  const loadForEdit = (item: AdminInsightItem) => {
    setEditingId(item.id);
    setTitle(item.title);
    setSlug(item.slug);
    setExcerpt(item.excerpt);
    setCategory(item.category);
    setPracticeSlug(item.practiceSlug || "");
    setCoverImage(item.coverImage);
    setReadTimeMin(item.readTimeMin);
    setTrendingRank(item.trendingRank ? String(item.trendingRank) : "");
    setStatus(item.status as "DRAFT" | "PUBLISHED");
    setContentMd(item.contentMd);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    const payload = {
      title,
      slug,
      excerpt,
      category,
      practiceSlug: practiceSlug || null,
      coverImage,
      readTimeMin,
      trendingRank: trendingRank ? Number(trendingRank) : null,
      status,
      contentMd,
    };

    const res = await fetch(
      editingId ? `/api/admin/insights/${editingId}` : "/api/admin/insights",
      {
        method: editingId ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      }
    );

    const data = await res.json();
    if (!res.ok) {
      setError(data.error || "Unable to save briefing.");
      return;
    }

    if (editingId) {
      setItems((prev) => prev.map((i) => (i.id === editingId ? data : i)));
    } else {
      setItems((prev) => [data, ...prev]);
    }
    resetForm();
  };

  const handleDelete = async (id: string) => {
    const res = await fetch(`/api/admin/insights/${id}`, { method: "DELETE" });
    if (res.ok) {
      setItems((prev) => prev.filter((i) => i.id !== id));
      if (editingId === id) resetForm();
    }
  };

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      {/* Editor */}
      <form
        onSubmit={handleSave}
        className="lg:col-span-7 rounded-2xl border border-[#0D1B2A]/12 bg-[#FFFFFF] p-6 shadow-sm space-y-4"
      >
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-serif text-[#0D1B2A]">
            {editingId ? "Edit Briefing" : "Create New Briefing"}
          </h2>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setPreview((p) => !p)}
              className="inline-flex items-center gap-1 rounded-lg border border-[#0D1B2A]/20 px-3 py-1.5 text-xs font-semibold"
            >
              <Eye className="h-3.5 w-3.5" />
              {preview ? "Edit Markdown" : "Preview"}
            </button>
            {editingId && (
              <button
                type="button"
                onClick={resetForm}
                className="text-xs font-semibold text-[#1B4D4E] underline"
              >
                New Post
              </button>
            )}
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <input
            type="text"
            required
            placeholder="Briefing Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="rounded-lg border border-[#0D1B2A]/20 bg-[#F8F7F4] px-3 py-2 text-sm"
          />
          <input
            type="text"
            required
            placeholder="url-slug-lowercase"
            value={slug}
            onChange={(e) => setSlug(e.target.value)}
            className="rounded-lg border border-[#0D1B2A]/20 bg-[#F8F7F4] px-3 py-2 text-sm"
          />
          <input
            type="text"
            required
            placeholder="Category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="rounded-lg border border-[#0D1B2A]/20 bg-[#F8F7F4] px-3 py-2 text-sm"
          />
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value as "DRAFT" | "PUBLISHED")}
            className="rounded-lg border border-[#0D1B2A]/20 bg-[#F8F7F4] px-3 py-2 text-sm"
          >
            <option value="DRAFT">DRAFT</option>
            <option value="PUBLISHED">PUBLISHED</option>
          </select>
          <select
            value={trendingRank}
            onChange={(e) => setTrendingRank(e.target.value)}
            className="rounded-lg border border-[#0D1B2A]/20 bg-[#F8F7F4] px-3 py-2 text-sm"
          >
            <option value="">Not in Trending 01–04</option>
            <option value="1">Trending #01</option>
            <option value="2">Trending #02</option>
            <option value="3">Trending #03</option>
            <option value="4">Trending #04</option>
          </select>
          <input
            type="number"
            min={1}
            max={60}
            value={readTimeMin}
            onChange={(e) => setReadTimeMin(Number(e.target.value) || 5)}
            className="rounded-lg border border-[#0D1B2A]/20 bg-[#F8F7F4] px-3 py-2 text-sm"
          />
        </div>

        <input
          type="text"
          required
          placeholder="Concise executive excerpt..."
          value={excerpt}
          onChange={(e) => setExcerpt(e.target.value)}
          className="w-full rounded-lg border border-[#0D1B2A]/20 bg-[#F8F7F4] px-3 py-2 text-sm"
        />

        {preview ? (
          <div className="min-h-[240px] rounded-xl border border-[#0D1B2A]/12 bg-[#F8F7F4] p-5 prose prose-sm max-w-none">
            <ReactMarkdown rehypePlugins={[rehypeSanitize]}>
              {contentMd}
            </ReactMarkdown>
          </div>
        ) : (
          <textarea
            rows={10}
            required
            value={contentMd}
            onChange={(e) => setContentMd(e.target.value)}
            className="w-full rounded-lg border border-[#0D1B2A]/20 bg-[#F8F7F4] p-3 font-mono text-xs"
          />
        )}

        {error && <p className="text-xs text-red-700">{error}</p>}

        <button
          type="submit"
          className="inline-flex items-center gap-2 rounded-lg bg-[#0D1B2A] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#1B4D4E]"
        >
          <Plus className="h-4 w-4 text-[#A9844F]" />
          {editingId ? "Update Briefing" : "Publish / Save Briefing"}
        </button>
      </form>

      {/* List */}
      <div className="lg:col-span-5 space-y-3">
        {items.map((item) => (
          <div
            key={item.id}
            className="rounded-xl border border-[#0D1B2A]/12 bg-[#FFFFFF] p-4 shadow-xs flex items-start justify-between gap-3"
          >
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-wider">
                <span
                  className={`rounded px-2 py-0.5 ${
                    item.status === "PUBLISHED"
                      ? "bg-[#1B4D4E] text-white"
                      : "bg-[#EFECE6] text-[#4A5565]"
                  }`}
                >
                  {item.status}
                </span>
                {item.trendingRank && (
                  <span className="rounded bg-[#0D1B2A] px-2 py-0.5 text-[#A9844F]">
                    Trending 0{item.trendingRank}
                  </span>
                )}
              </div>
              <h3 className="text-sm font-serif font-semibold text-[#0D1B2A]">
                {item.title}
              </h3>
              <p className="text-[11px] text-[#4A5565]">{item.category}</p>
            </div>
            <div className="flex gap-1 shrink-0">
              <button
                type="button"
                onClick={() => loadForEdit(item)}
                className="rounded p-1.5 text-[#1B4D4E] hover:bg-[#EFECE6]"
                aria-label="Edit briefing"
              >
                <Edit3 className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => handleDelete(item.id)}
                className="rounded p-1.5 text-red-700 hover:bg-red-50"
                aria-label="Delete briefing"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
