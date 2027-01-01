import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/site/PageHeader";
import { Section } from "@/components/site/Section";
import { Reveal } from "@/components/site/Reveal";
import { ContactBand } from "@/components/site/ContactBand";
import { seo } from "@/lib/seo";
import { INDUSTRIES, SERVICES } from "@/lib/content";
import { ArrowUpRight } from "lucide-react";

export const metadata: Metadata = seo({
  title: "Industries",
  description:
    "Industry practice at ABHYNEXX TECH: fintech, healthcare, retail, manufacturing, logistics, education, real estate, hospitality, public sector and professional services.",
  path: "/industries",
  keywords: ["industry software solutions", "fintech healthcare retail manufacturing software"],
});

const CONTROLS: Record<string, string[]> = {
  fintech: ["Ledger integrity and reconciliation", "Immutable audit trails", "Regulatory reporting exports"],
  healthcare: ["Consent and access logging", "Privacy-first integrations", "Appointment and record flows"],
  retail: ["Catalogue and price integrity", "Inventory sync across channels", "Checkout and payment resilience"],
  manufacturing: ["Plant and supplier data", "Quality workflow capture", "Inventory valuation accuracy"],
  logistics: ["Dispatch and route state", "Proof-of-delivery capture", "Client visibility portals"],
  education: ["Cohort and enrolment records", "Assessment integrity", "Verifiable certification"],
  realestate: ["Unit inventory and bookings", "Channel partner workflows", "Document and token records"],
  hospitality: ["Booking and rate operations", "Guest messaging", "Loyalty and fulfilment"],
  public: ["Accessible citizen interfaces", "Casework transparency", "Grants and funds tracking"],
  professional: ["Engagement and utilisation", "Resource planning", "Client collaboration portals"],
};

export default function IndustriesPage() {
  return (
    <>
      <PageHeader
        index="/ 07"
        label="Industries"
        title="Domain knowledge is a delivery feature."
        lede="Regulations, data shapes and failure modes differ by industry. We bring the controls each domain expects rather than discovering them halfway through a build."
        crumbs={[{ label: "Industries" }]}
      />

      <Section index="01" label="Practice" title="Ten domains, their controls." wide>
        <div className="grid gap-px border border-line bg-line md:grid-cols-2 xl:grid-cols-3">
          {INDUSTRIES.map((ind, i) => (
            <Reveal key={ind.slug} delay={(i % 6) * 0.03} className="flex flex-col bg-panel p-7">
              <div className="flex items-center justify-between">
                <span className="legend legend-live">{String(i + 1).padStart(2, "0")}</span>
                <span className="legend">Industry</span>
              </div>
              <h2 className="font-display mt-5 text-[1.12rem] font-semibold text-ink">{ind.name}</h2>
              <p className="mt-3 text-sm leading-relaxed text-mute">{ind.note}</p>
              <ul className="mt-5 space-y-2 border-t border-line pt-4">
                {(CONTROLS[ind.slug] ?? []).map((c) => (
                  <li key={c} className="flex items-start gap-2 text-[0.82rem] text-dim">
                    <span className="mt-1.5 h-1 w-1 shrink-0 bg-blue" />
                    {c}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section
        index="02"
        label="Cross-industry"
        title="Services that travel across every domain."
        wide
      >
        <div className="flex flex-wrap gap-2">
          {SERVICES.map((s) => (
            <Link
              key={s.slug}
              href={`/services/${s.slug}`}
              className="group flex items-center gap-1.5 border border-line px-3.5 py-2.5 font-mono text-[0.72rem] tracking-wide text-mute transition-colors hover:border-blue hover:text-blue-soft"
            >
              {s.name}
              <ArrowUpRight size={12} className="opacity-0 transition-opacity group-hover:opacity-100" />
            </Link>
          ))}
        </div>
      </Section>

      <ContactBand />
    </>
  );
}
