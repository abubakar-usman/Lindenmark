import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { BRAND_CONFIG } from "@/config/brand";
import { safeJsonParse } from "@/lib/utils";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { SafeImage } from "@/components/media/SafeImage";
import {
  LeadershipVault,
  type RoleEntry,
  type EducationEntry,
  type SkillEntry,
  type CertificationEntry,
} from "@/components/leadership/LeadershipVault";
import { Mail, Phone, Linkedin, MapPin, ArrowUpRight } from "lucide-react";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: `${BRAND_CONFIG.founder.name} — Founding Managing Partner`,
  description: BRAND_CONFIG.founder.headline,
};

export default async function LeadershipPage() {
  const member = await prisma.leadershipMember.findUnique({
    where: { slug: BRAND_CONFIG.founder.slug },
  });
  if (!member) notFound();

  const roles = safeJsonParse<RoleEntry[]>(member.rolesJson, []);
  const education = safeJsonParse<EducationEntry[]>(member.educationJson, []);
  const skills = safeJsonParse<SkillEntry[]>(member.skillsJson, []);
  const certifications = safeJsonParse<CertificationEntry[]>(
    member.certificationsJson,
    []
  );

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: member.name,
    jobTitle: member.roleTitle,
    worksFor: { "@type": "Organization", name: BRAND_CONFIG.name },
    sameAs: [member.linkedinUrl],
  };

  return (
    <div className="pt-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Profile Header */}
      <section className="bg-[#0D1B2A] text-[#F8F7F4] py-16 border-b border-[#A9844F]/25">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid gap-10 lg:grid-cols-12 items-center">
          <div className="lg:col-span-4 flex flex-col items-center lg:items-start space-y-4">
            <div className="relative h-64 w-64 rounded-2xl overflow-hidden border-2 border-[#A9844F]/55 bg-[#16263A] shadow-2xl">
              <SafeImage
                src={member.portraitPath || "/images/logo.jpeg"}
                alt={member.name}
                fill
                sizes="256px"
                className="object-cover"
              />
            </div>
            <div className="space-y-1.5 text-xs text-[#EFECE6]/85">
              <div className="flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 text-[#A9844F]" />
                <span>{member.baseLocation}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-3.5 w-3.5 text-[#A9844F]" />
                <a href={`tel:${member.phone}`} className="hover:text-white">
                  {member.phone}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 text-[#A9844F]" />
                <a href={`mailto:${member.email}`} className="hover:text-white">
                  {member.email}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Linkedin className="h-3.5 w-3.5 text-[#A9844F]" />
                <a
                  href={member.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white underline"
                >
                  LinkedIn Profile
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8 space-y-4">
            <Breadcrumbs items={[{ label: "Leadership" }]} />
            <span className="inline-block rounded-full border border-[#A9844F]/50 bg-[#16263A] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-widest text-[#A9844F]">
              {member.roleTitle}
            </span>
            <h1 className="text-4xl sm:text-5xl font-serif">{member.name}</h1>
            <p className="text-sm font-medium text-[#A9844F] leading-relaxed">
              {member.headline}
            </p>
            <p className="text-base leading-relaxed text-[#EFECE6]/85">
              {member.executiveSummary}
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                href="/contact?tab=board"
                className="inline-flex items-center gap-2 rounded-lg bg-[#A9844F] px-5 py-3 text-sm font-semibold text-[#0D1B2A] hover:bg-[#bfa06e]"
              >
                Board &amp; Speaking Inquiries
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link
                href="/contact?tab=rfp"
                className="inline-flex items-center gap-2 rounded-lg border border-white/25 px-5 py-3 text-sm font-semibold text-white hover:border-[#A9844F]"
              >
                Submit Confidential Mandate
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Full Verified Vault */}
      <section className="bg-[#F8F7F4] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Section 13C: Monochrome Prior Institutional Experience Strip */}
          <div className="rounded-2xl border border-[#0D1B2A]/12 bg-[#FFFFFF] p-6 shadow-xs">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A9844F]">
              Founding Principal&apos;s Prior Institutional Experience
            </p>
            <p className="mt-1 text-xs text-[#4A5565]">
              Factual past institutional roles and regulatory service—displayed without implying
              current firm endorsement or partnership.
            </p>
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              {[
                {
                  name: "Ernst & Young (EY)",
                  detail: "Manager — Audit & Assurance (Ford Rhodes Sidat Hyder & Co., Lahore)",
                },
                {
                  name: "SECP",
                  detail: "Deputy Director — Corporate Law Division (Apex Corporate Regulator)",
                },
                {
                  name: "P4A (PPP Authority)",
                  detail: "Director General — Public Private Partnership Authority, Lahore",
                },
              ].map((inst) => (
                <div
                  key={inst.name}
                  className="rounded-xl border border-[#0D1B2A]/10 bg-[#F8F7F4] px-4 py-3 grayscale opacity-80 hover:opacity-100 transition-opacity"
                >
                  <p className="text-sm font-serif font-semibold text-[#0D1B2A]">
                    {inst.name}
                  </p>
                  <p className="mt-0.5 text-xs text-[#4A5565]">{inst.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <LeadershipVault
            roles={roles}
            education={education}
            skills={skills}
            certifications={certifications}
          />
        </div>
      </section>
    </div>
  );
}
