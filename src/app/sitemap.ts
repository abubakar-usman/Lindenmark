import type { MetadataRoute } from "next";
import { BRAND_CONFIG } from "@/config/brand";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = BRAND_CONFIG.siteUrl;

  const staticRoutes = [
    "",
    "/practices",
    "/industries",
    "/c-suite",
    "/esg-climate",
    "/about",
    "/leadership",
    "/global-presence",
    "/case-studies",
    "/tools",
    "/tools/cash-runway-diagnostic",
    "/tools/esg-readiness-check",
    "/tools/ppp-bankability-screen",
    "/insights",
    "/contact",
    "/privacy-policy",
    "/cookie-policy",
    "/terms-of-use",
    "/confidentiality-notice",
    "/disclaimer",
  ].map((route) => ({
    url: `${base}${route}`,
    lastModified: new Date(),
  }));

  const [practices, industries, insights] = await Promise.all([
    prisma.practiceArea.findMany({ select: { slug: true, updatedAt: true } }),
    prisma.industry.findMany({ select: { slug: true, updatedAt: true } }),
    prisma.insightPost.findMany({
      where: { status: "PUBLISHED" },
      select: { slug: true, updatedAt: true },
    }),
  ]);

  return [
    ...staticRoutes,
    ...practices.map((p) => ({
      url: `${base}/practices/${p.slug}`,
      lastModified: p.updatedAt,
    })),
    ...industries.map((i) => ({
      url: `${base}/industries/${i.slug}`,
      lastModified: i.updatedAt,
    })),
    ...insights.map((post) => ({
      url: `${base}/insights/${post.slug}`,
      lastModified: post.updatedAt,
    })),
  ];
}
