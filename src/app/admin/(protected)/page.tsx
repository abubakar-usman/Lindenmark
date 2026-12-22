import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { formatDate } from "@/lib/utils";
import { AdminOverviewChart } from "@/components/admin/AdminOverviewChart";

export const dynamic = "force-dynamic";

export default async function AdminOverviewPage() {
  const [
    inquiriesCount,
    newInquiriesCount,
    publishedInsightsCount,
    subscribersCount,
    diagnosticsCount,
    recentInquiries,
    inquiriesByType,
  ] = await Promise.all([
    prisma.inquiry.count(),
    prisma.inquiry.count({ where: { status: "NEW" } }),
    prisma.insightPost.count({ where: { status: "PUBLISHED" } }),
    prisma.newsletterSubscriber.count({ where: { active: true } }),
    prisma.diagnosticSubmission.count(),
    prisma.inquiry.findMany({ orderBy: { createdAt: "desc" }, take: 5 }),
    prisma.inquiry.groupBy({
      by: ["inquiryType"],
      _count: { _all: true },
    }),
  ]);

  const chartData = [
    {
      label: "General",
      count:
        inquiriesByType.find((g) => g.inquiryType === "GENERAL")?._count._all ?? 0,
    },
    {
      label: "RFP",
      count: inquiriesByType.find((g) => g.inquiryType === "RFP")?._count._all ?? 0,
    },
    {
      label: "Board",
      count:
        inquiriesByType.find((g) => g.inquiryType === "BOARD_SPEAKING")?._count
          ._all ?? 0,
    },
    { label: "Diagnostics", count: diagnosticsCount },
    { label: "Subscribers", count: subscribersCount },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-serif text-[#0D1B2A]">
            Executive Partner Overview
          </h1>
          <p className="text-sm text-[#4A5565]">
            Live mandate intake, editorial knowledge base, and diagnostic activity.
          </p>
        </div>
        <Link
          href="/admin/inquiries"
          className="rounded-lg bg-[#0D1B2A] px-4 py-2 text-xs font-semibold text-[#F8F7F4] hover:bg-[#1B4D4E]"
        >
          Manage Inquiries →
        </Link>
      </div>

      {/* KPIs */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "Total Inquiries", value: inquiriesCount, sub: `${newInquiriesCount} New` },
          { label: "Published Briefings", value: publishedInsightsCount, sub: "Knowledge Base" },
          { label: "Newsletter Subscribers", value: subscribersCount, sub: "Active Opt-Ins" },
          { label: "Diagnostic Snapshots", value: diagnosticsCount, sub: "Saved Runs" },
        ].map((kpi) => (
          <div
            key={kpi.label}
            className="rounded-xl border border-[#0D1B2A]/12 bg-[#FFFFFF] p-5 shadow-sm"
          >
            <p className="text-xs text-[#4A5565]">{kpi.label}</p>
            <p className="mt-1 text-3xl font-serif font-semibold text-[#0D1B2A] tabular-nums">
              {kpi.value}
            </p>
            <p className="mt-1 text-[11px] font-semibold text-[#1B4D4E]">{kpi.sub}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-6 rounded-2xl border border-[#0D1B2A]/12 bg-[#FFFFFF] p-6 shadow-sm space-y-3">
          <h2 className="text-lg font-serif text-[#0D1B2A]">
            Intake &amp; Engagement Mix
          </h2>
          <AdminOverviewChart data={chartData} />
        </div>

        <div className="lg:col-span-6 rounded-2xl border border-[#0D1B2A]/12 bg-[#FFFFFF] p-6 shadow-sm space-y-4">
          <h2 className="text-lg font-serif text-[#0D1B2A]">
            Recent Inquiries &amp; RFP Submissions
          </h2>
          {recentInquiries.length === 0 ? (
            <p className="text-sm text-[#4A5565]">No inquiries received yet.</p>
          ) : (
            <div className="space-y-3">
              {recentInquiries.map((inq) => (
                <div
                  key={inq.id}
                  className="flex items-center justify-between rounded-xl bg-[#F8F7F4] border border-[#0D1B2A]/10 px-4 py-3 text-xs"
                >
                  <div>
                    <p className="font-semibold text-[#0D1B2A]">
                      <span className="tabular-nums text-[#A9844F] mr-2">
                        {inq.referenceCode}
                      </span>
                      {inq.organization}
                    </p>
                    <p className="text-[#4A5565]">
                      {inq.fullName} · {inq.inquiryType}
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="inline-block rounded bg-[#0D1B2A] px-2 py-0.5 text-[10px] font-semibold text-[#A9844F]">
                      {inq.status}
                    </span>
                    <p className="mt-1 text-[11px] text-[#4A5565] tabular-nums">
                      {formatDate(inq.createdAt)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
