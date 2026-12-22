import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { CsuiteAgendaTabs } from "@/components/home/CsuiteAgendaTabs";

export const metadata: Metadata = {
  title: "C-Suite Executive Agendas",
  description:
    "Role-specific advisory agendas for CEOs, CFOs, COOs, CROs, Board Directors, Public Sector Authorities, and PE Sponsors.",
};

export default function CsuitePage() {
  return (
    <div className="pt-20">
      <section className="bg-[#0D1B2A] text-[#F8F7F4] py-16 border-b border-[#A9844F]/25">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-4">
          <Breadcrumbs items={[{ label: "C-Suite Agendas" }]} />
          <h1 className="text-4xl sm:text-5xl font-serif">
            C-Suite &amp; Sovereign Decision Lenses
          </h1>
          <p className="max-w-2xl text-base text-[#EFECE6]/85">
            Seven distinct executive mandates—each backed by direct operational, financial,
            regulatory, and board-level credentials.
          </p>
        </div>
      </section>

      <section className="bg-[#EFECE6] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <CsuiteAgendaTabs />
        </div>
      </section>
    </div>
  );
}
