"use client";

import { useState } from "react";
import { Download, Trash2, FileText, X } from "lucide-react";

export interface AdminInquiryItem {
  id: string;
  referenceCode: string;
  inquiryType: string;
  fullName: string;
  businessEmail: string;
  phone: string | null;
  organization: string;
  roleTitle: string | null;
  countryRegion: string;
  practiceSlug: string | null;
  urgency: string;
  messageBrief: string;
  attachmentName: string | null;
  status: string;
  internalNotes: string | null;
  createdAt: string;
}

export function InquiriesManager({
  initialItems,
}: {
  initialItems: AdminInquiryItem[];
}) {
  const [items, setItems] = useState<AdminInquiryItem[]>(initialItems);
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [selected, setSelected] = useState<AdminInquiryItem | null>(null);
  const [notes, setNotes] = useState("");
  const [saving, setSaving] = useState(false);

  const filtered =
    statusFilter === "ALL"
      ? items
      : items.filter((i) => i.status === statusFilter);

  const openDrawer = (item: AdminInquiryItem) => {
    setSelected(item);
    setNotes(item.internalNotes || "");
  };

  const updateInquiry = async (
    id: string,
    payload: { status?: string; internalNotes?: string }
  ) => {
    setSaving(true);
    try {
      const res = await fetch(`/api/admin/inquiries/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (res.ok) {
        const updated = await res.json();
        setItems((prev) =>
          prev.map((i) => (i.id === id ? { ...i, ...updated } : i))
        );
        if (selected?.id === id) {
          setSelected((prev) => (prev ? { ...prev, ...updated } : null));
        }
      }
    } finally {
      setSaving(false);
    }
  };

  const deleteInquiry = async (id: string) => {
    const res = await fetch(`/api/admin/inquiries/${id}`, { method: "DELETE" });
    if (res.ok) {
      setItems((prev) => prev.filter((i) => i.id !== id));
      if (selected?.id === id) setSelected(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {["ALL", "NEW", "REVIEWED", "QUALIFIED", "ARCHIVED"].map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setStatusFilter(st)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
                statusFilter === st
                  ? "bg-[#0D1B2A] text-white"
                  : "bg-[#FFFFFF] border border-[#0D1B2A]/15 text-[#4A5565]"
              }`}
            >
              {st}
            </button>
          ))}
        </div>

        <a
          href="/api/admin/inquiries/export"
          download
          className="inline-flex items-center gap-1.5 rounded-lg bg-[#1B4D4E] px-4 py-2 text-xs font-semibold text-white hover:bg-[#143c3d]"
        >
          <Download className="h-3.5 w-3.5" />
          Export RFC-4180 CSV
        </a>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-[#0D1B2A]/12 bg-[#FFFFFF] shadow-sm">
        <table className="w-full text-left text-xs">
          <thead className="border-b border-[#0D1B2A]/10 bg-[#F8F7F4] text-[11px] uppercase tracking-wider text-[#4A5565]">
            <tr>
              <th className="px-4 py-3">Ref</th>
              <th className="px-4 py-3">Organization / Contact</th>
              <th className="px-4 py-3">Type</th>
              <th className="px-4 py-3">Urgency</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">RFP File</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#0D1B2A]/10">
            {filtered.map((item) => (
              <tr key={item.id} className="hover:bg-[#F8F7F4]/60">
                <td className="px-4 py-3 font-semibold text-[#A9844F] tabular-nums">
                  {item.referenceCode}
                </td>
                <td className="px-4 py-3">
                  <p className="font-semibold text-[#0D1B2A]">{item.organization}</p>
                  <p className="text-[#4A5565]">
                    {item.fullName} · {item.businessEmail}
                  </p>
                </td>
                <td className="px-4 py-3 font-medium text-[#1B4D4E]">
                  {item.inquiryType}
                </td>
                <td className="px-4 py-3 text-[#4A5565]">{item.urgency}</td>
                <td className="px-4 py-3">
                  <span className="rounded bg-[#0D1B2A] px-2 py-0.5 text-[10px] font-semibold text-[#A9844F]">
                    {item.status}
                  </span>
                </td>
                <td className="px-4 py-3">
                  {item.attachmentName ? (
                    <a
                      href={`/api/admin/inquiries/${item.id}/attachment`}
                      className="inline-flex items-center gap-1 font-semibold text-[#1B4D4E] underline"
                    >
                      <FileText className="h-3.5 w-3.5" />
                      Download
                    </a>
                  ) : (
                    <span className="text-[#4A5565]">—</span>
                  )}
                </td>
                <td className="px-4 py-3 text-right space-x-2">
                  <button
                    type="button"
                    onClick={() => openDrawer(item)}
                    className="rounded border border-[#0D1B2A]/20 px-2.5 py-1 font-semibold text-[#0D1B2A] hover:border-[#A9844F]"
                  >
                    Inspect
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteInquiry(item.id)}
                    aria-label="Delete inquiry"
                    className="rounded p-1 text-red-700 hover:bg-red-50"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={7} className="px-4 py-8 text-center text-[#4A5565]">
                  No inquiries in this pipeline stage.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Detail Drawer */}
      {selected && (
        <div className="fixed inset-0 z-50 flex justify-end bg-[#0D1B2A]/60 backdrop-blur-xs">
          <div className="w-full max-w-lg bg-[#FFFFFF] h-full overflow-y-auto p-6 shadow-2xl space-y-5">
            <div className="flex items-center justify-between border-b border-[#0D1B2A]/10 pb-3">
              <div>
                <p className="text-xs font-semibold text-[#A9844F] tabular-nums">
                  {selected.referenceCode}
                </p>
                <h2 className="text-xl font-serif text-[#0D1B2A]">
                  {selected.organization}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="rounded p-1.5 hover:bg-[#EFECE6]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-2 text-xs text-[#4A5565]">
              <p>
                <strong className="text-[#0D1B2A]">Contact:</strong> {selected.fullName}{" "}
                ({selected.roleTitle || "N/A"}) · {selected.businessEmail} ·{" "}
                {selected.phone || "No phone"}
              </p>
              <p>
                <strong className="text-[#0D1B2A]">Region:</strong>{" "}
                {selected.countryRegion} ·{" "}
                <strong className="text-[#0D1B2A]">Practice:</strong>{" "}
                {selected.practiceSlug || "General"}
              </p>
            </div>

            <div className="rounded-xl bg-[#F8F7F4] border border-[#0D1B2A]/10 p-4 text-sm text-[#121821] whitespace-pre-wrap">
              {selected.messageBrief}
            </div>

            {selected.attachmentName && (
              <a
                href={`/api/admin/inquiries/${selected.id}/attachment`}
                className="inline-flex items-center gap-2 rounded-lg border border-[#1B4D4E] px-4 py-2 text-xs font-semibold text-[#1B4D4E]"
              >
                <FileText className="h-4 w-4" /> Download Private Attachment (
                {selected.attachmentName})
              </a>
            )}

            <div className="space-y-3 pt-2 border-t border-[#0D1B2A]/10">
              <label className="block space-y-1 text-xs font-semibold text-[#0D1B2A]">
                <span>Pipeline Status</span>
                <select
                  value={selected.status}
                  onChange={(e) =>
                    updateInquiry(selected.id, { status: e.target.value })
                  }
                  className="w-full rounded-lg border border-[#0D1B2A]/20 bg-[#F8F7F4] px-3 py-2 text-sm"
                >
                  <option value="NEW">NEW</option>
                  <option value="REVIEWED">REVIEWED</option>
                  <option value="QUALIFIED">QUALIFIED</option>
                  <option value="ARCHIVED">ARCHIVED</option>
                </select>
              </label>

              <label className="block space-y-1 text-xs font-semibold text-[#0D1B2A]">
                <span>Internal Partner Notes</span>
                <textarea
                  rows={4}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full rounded-lg border border-[#0D1B2A]/20 bg-[#F8F7F4] px-3 py-2 text-sm"
                />
              </label>

              <button
                type="button"
                disabled={saving}
                onClick={() =>
                  updateInquiry(selected.id, { internalNotes: notes })
                }
                className="rounded-lg bg-[#0D1B2A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1B4D4E]"
              >
                {saving ? "Saving..." : "Save Notes"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
