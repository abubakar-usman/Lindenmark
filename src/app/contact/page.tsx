import { Suspense } from "react";
import type { Metadata } from "next";
import { BRAND_CONFIG } from "@/config/brand";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ContactPortalForm } from "@/components/contact/ContactPortalForm";
import { SafeImage } from "@/components/media/SafeImage";
import { Mail, Phone, Linkedin, MapPin, ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact & Confidential RFP Portal",
  description:
    "Initiate a general inquiry, confidential mandate / RFP submission, or board & speaking invitation with Lindenmark Advisory Group.",
};

export default function ContactPage() {
  return (
    <div className="pt-20">
      <section className="relative bg-[#0D1B2A] text-[#F8F7F4] py-16 overflow-hidden border-b border-[#A9844F]/25">
        <div className="absolute inset-0 opacity-20">
          <SafeImage
            src="/heroes/contact-architecture.webp"
            alt="Architectural stone and glass facade"
            fill
            sizes="100vw"
            className="object-cover"
          />
        </div>
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-4">
          <Breadcrumbs items={[{ label: "Contact & RFP Portal" }]} />
          <h1 className="text-4xl sm:text-5xl font-serif">
            Confidential Mandate &amp; Advisory Intake
          </h1>
          <p className="max-w-2xl text-base text-[#EFECE6]/85">
            Submit an inquiry, upload an encrypted RFP terms-of-reference package, or request
            board and speaking availability directly with our principal desk.
          </p>
        </div>
      </section>

      <section className="bg-[#F8F7F4] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <Suspense
              fallback={
                <div className="rounded-2xl border border-[#0D1B2A]/12 bg-white p-8 text-sm text-[#4A5565]">
                  Loading confidential portal...
                </div>
              }
            >
              <ContactPortalForm />
            </Suspense>
          </div>

          <aside className="lg:col-span-4 space-y-6">
            <div className="rounded-2xl bg-[#0D1B2A] text-[#F8F7F4] p-6 space-y-4 border border-[#A9844F]/30">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#A9844F]">
                <ShieldCheck className="h-4 w-4" />
                <span>Principal Contact Desk</span>
              </div>
              <div className="space-y-3 text-sm text-[#EFECE6]/90">
                <p className="font-serif text-xl text-white">
                  {BRAND_CONFIG.founder.name}
                </p>
                <p className="text-xs text-[#A9844F]">{BRAND_CONFIG.founder.title}</p>
                <div className="pt-2 space-y-2.5 text-xs">
                  <div className="flex items-center gap-2.5">
                    <MapPin className="h-4 w-4 text-[#A9844F] shrink-0" />
                    <span>KSA · UAE · UK · USA</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Phone className="h-4 w-4 text-[#A9844F] shrink-0" />
                    <a href={BRAND_CONFIG.contact.phoneHref} className="hover:text-white">
                      {BRAND_CONFIG.contact.phoneDisplay}
                    </a>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Mail className="h-4 w-4 text-[#A9844F] shrink-0" />
                    <a
                      href={`mailto:${BRAND_CONFIG.contact.inquiriesEmail}`}
                      className="hover:text-white"
                    >
                      {BRAND_CONFIG.contact.inquiriesEmail}
                    </a>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Linkedin className="h-4 w-4 text-[#A9844F] shrink-0" />
                    <a
                      href={BRAND_CONFIG.founder.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline hover:text-white"
                    >
                      LinkedIn Profile
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-[#0D1B2A]/12 bg-[#EFECE6] p-6 space-y-2">
              <h2 className="font-sans text-xs font-semibold uppercase tracking-widest text-[#1B4D4E]">
                Security &amp; NDA Protocol
              </h2>
              <p className="text-xs leading-relaxed text-[#4A5565]">
                Uploaded RFP packages are stored outside the public web root with randomized
                identifiers and protected by rate limiting, MIME/extension allowlists, and
                authenticated admin-only retrieval.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
