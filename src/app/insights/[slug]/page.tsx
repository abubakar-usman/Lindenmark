import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import rehypeSanitize from "rehype-sanitize";
import { prisma } from "@/lib/prisma";
import { formatDate } from "@/lib/utils";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { SafeImage } from "@/components/media/SafeImage";
import {
  ArticleProgressBar,
  ShareBriefButtons,
} from "@/components/insights/ArticleProgressAndToc";
import { ArrowUpRight } from "lucide-react";

export const dynamic = "force-dynamic";

function extractHeadings(md: string): string[] {
  return md
    .split("\n")
    .filter((line) => /^##\s+/.test(line) || /^###\s+/.test(line))
    .map((line) => line.replace(/^#{2,3}\s+/, "").trim());
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await prisma.insightPost.findFirst({
    where: { slug, status: "PUBLISHED" },
  });
  if (!post) return { title: "Briefing Not Found" };
  return { title: post.title, description: post.excerpt };
}

export default async function InsightDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await prisma.insightPost.findFirst({
    where: { slug, status: "PUBLISHED" },
  });
  if (!post) notFound();

  const related = await prisma.insightPost.findMany({
    where: { status: "PUBLISHED", slug: { not: slug } },
    orderBy: { publishedAt: "desc" },
    take: 2,
  });

  const headings = extractHeadings(post.contentMd);

  return (
    <div className="pt-20">
      <ArticleProgressBar />

      <section className="bg-[#0D1B2A] text-[#F8F7F4] py-14 border-b border-[#A9844F]/25">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-4">
          <Breadcrumbs
            items={[
              { label: "Insights", href: "/insights" },
              { label: post.category },
            ]}
          />
          <div className="flex flex-wrap items-center gap-3 text-xs text-[#A9844F] font-semibold uppercase tracking-wider">
            <span>{post.category}</span>
            <span>·</span>
            <span className="tabular-nums">{post.readTimeMin} min read</span>
            <span>·</span>
            <span className="tabular-nums">{formatDate(post.publishedAt)}</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-serif leading-tight">
            {post.title}
          </h1>
          <p className="text-base sm:text-lg text-[#EFECE6]/85">{post.excerpt}</p>
          <p className="text-xs text-[#EFECE6]/70">
            Authored by <strong className="text-white">{post.authorName}</strong>
          </p>
        </div>
      </section>

      <section className="bg-[#F8F7F4] py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 grid gap-10 lg:grid-cols-12">
          {/* Article Body */}
          <article className="lg:col-span-8 space-y-6">
            <div className="relative h-64 sm:h-80 w-full rounded-2xl overflow-hidden border border-[#0D1B2A]/12 bg-[#0D1B2A]">
              <SafeImage
                src={post.coverImage}
                alt={post.title}
                fill
                sizes="(max-width: 1024px) 100vw, 66vw"
                className="object-cover"
              />
            </div>

            <ShareBriefButtons title={post.title} />

            <div className="rounded-2xl border border-[#0D1B2A]/12 bg-[#FFFFFF] p-6 sm:p-10 shadow-sm prose prose-slate max-w-none prose-headings:font-serif prose-headings:text-[#0D1B2A] prose-a:text-[#1B4D4E] prose-strong:text-[#0D1B2A]">
              <ReactMarkdown rehypePlugins={[rehypeSanitize]}>
                {post.contentMd}
              </ReactMarkdown>
            </div>
          </article>

          {/* Sticky TOC & CTA */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="sticky top-24 space-y-6">
              {headings.length > 0 && (
                <div className="rounded-2xl border border-[#0D1B2A]/12 bg-[#FFFFFF] p-5 space-y-3">
                  <p className="text-xs font-semibold uppercase tracking-widest text-[#A9844F]">
                    Briefing Outline
                  </p>
                  <ul className="space-y-2 text-xs font-medium text-[#4A5565]">
                    {headings.map((h) => (
                      <li key={h} className="border-l-2 border-[#EFECE6] pl-3">
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="rounded-2xl bg-[#0D1B2A] text-[#F8F7F4] p-6 space-y-4">
                <p className="text-xs font-semibold uppercase tracking-widest text-[#A9844F]">
                  Discuss This Topic
                </p>
                <p className="text-sm text-[#EFECE6]/85">
                  Explore how these frameworks apply to your organization&apos;s balance
                  sheet, governance, or transition roadmap.
                </p>
                <Link
                  href={`/contact?tab=rfp&practice=${post.practiceSlug || ""}`}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#A9844F] px-4 py-2.5 text-xs font-semibold text-[#0D1B2A] hover:bg-[#bfa06e]"
                >
                  Request Briefing Call
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </aside>
        </div>

        {/* Related */}
        {related.length > 0 && (
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 mt-14 pt-10 border-t border-[#0D1B2A]/10 space-y-5">
            <h2 className="text-2xl font-serif text-[#0D1B2A]">Related Briefings</h2>
            <div className="grid gap-6 md:grid-cols-2">
              {related.map((r) => (
                <Link
                  key={r.id}
                  href={`/insights/${r.slug}`}
                  className="rounded-xl border border-[#0D1B2A]/12 bg-[#FFFFFF] p-5 hover:border-[#A9844F] transition-colors space-y-1.5"
                >
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#1B4D4E]">
                    {r.category}
                  </span>
                  <h3 className="text-lg font-serif text-[#0D1B2A]">{r.title}</h3>
                  <p className="text-xs text-[#4A5565]">{r.excerpt}</p>
                </Link>
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
