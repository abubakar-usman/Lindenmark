import { prisma } from "@/lib/prisma";
import { formatDate } from "@/lib/utils";
import { Download } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function AdminSubscribersPage() {
  const subscribers = await prisma.newsletterSubscriber.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-serif text-[#0D1B2A]">
            Executive Dispatch Subscribers
          </h1>
          <p className="text-sm text-[#4A5565]">
            Total active subscribers:{" "}
            <strong className="tabular-nums">{subscribers.length}</strong>
          </p>
        </div>

        <a
          href="/api/admin/subscribers/export"
          download
          className="inline-flex items-center gap-1.5 rounded-lg bg-[#1B4D4E] px-4 py-2 text-xs font-semibold text-white hover:bg-[#143c3d]"
        >
          <Download className="h-3.5 w-3.5" />
          Export Subscribers CSV
        </a>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-[#0D1B2A]/12 bg-[#FFFFFF] shadow-sm">
        <table className="w-full text-left text-xs">
          <thead className="border-b border-[#0D1B2A]/10 bg-[#F8F7F4] text-[11px] uppercase tracking-wider text-[#4A5565]">
            <tr>
              <th className="px-4 py-3">Email</th>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Source</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Subscribed</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#0D1B2A]/10">
            {subscribers.map((s) => (
              <tr key={s.id}>
                <td className="px-4 py-3 font-semibold text-[#0D1B2A]">{s.email}</td>
                <td className="px-4 py-3 text-[#4A5565]">{s.fullName || "—"}</td>
                <td className="px-4 py-3 text-[#1B4D4E]">{s.source}</td>
                <td className="px-4 py-3">
                  <span className="rounded bg-[#EFECE6] px-2 py-0.5 text-[10px] font-semibold">
                    {s.active ? "ACTIVE" : "INACTIVE"}
                  </span>
                </td>
                <td className="px-4 py-3 text-[#4A5565] tabular-nums">
                  {formatDate(s.createdAt)}
                </td>
              </tr>
            ))}
            {subscribers.length === 0 && (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-center text-[#4A5565]">
                  No subscribers yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
