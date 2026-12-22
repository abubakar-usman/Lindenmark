import { redirect, notFound } from "next/navigation";
import { BRAND_CONFIG } from "@/config/brand";

export default async function LeadershipMemberSlugPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (slug === BRAND_CONFIG.founder.slug) {
    redirect("/leadership");
  }
  notFound();
}
