import { ConceptCards } from "@/components/home/Showcase";
import type { Metadata } from "next";
import Link from "next/link";
import { SERVICES } from "@/lib/content";
import { PageHeader } from "@/components/site/PageHeader";
import { Section } from "@/components/site/Section";
import { Reveal } from "@/components/site/Reveal";
import { ContactBand } from "@/components/site/ContactBand";
import { seo } from "@/lib/seo";
import * as Icons from "lucide-react";
import { ArrowUpRight } from "lucide-react";

export const metadata: Metadata = seo({
  title: "Services",
  description:
    "Twenty-eight technology service lines from ABHYNEXX TECH: web and mobile development, enterprise software, AI and machine learning, ERP and CRM, cloud engineering, data analytics and technical consulting.",
  path: "/services",
  keywords: ["technology services", "software development services", "AI development", "ERP CRM cloud services"],
});

export default function ServicesPage() {
  const flagship = SERVICES.filter((s) => s.flagship);
  const rest = SERVICES.filter((s) => !s.flagship);

  return (
    <>
      <PageHeader
        index="/ 01"
        label="Services"
        title="Twenty-eight ways we engineer for you."
        lede="Each service line ships with a documented workflow, a defined stack, a deliverables list and a quote request. Pick the one that matches your problem — we will tell you honestly if another fits better."
        crumbs={[{ label: "Services" }]}
        aside={
          <div className="border border-line bg-panel p-5">
            <span className="legend legend-live">Coverage</span>
            <p className="mt-3 font-mono text-[0.84rem] leading-relaxed text-mute">
              28 service lines · 6 flagship capabilities · 10 industries
            </p>
          </div>
        }
      />

      <Section index="01" label="Flagship" title="Core capabilities." wide>
        <div className="grid gap-px border border-line bg-line md:grid-cols-2 xl:grid-cols-3">
          {flagship.map((s, i) => {
            const Icon = (Icons as unknown as Record<string, Icons.LucideIcon>)[s.icon] ?? Icons.Cpu;
            return (
              <Reveal key={s.slug} delay={i * 0.04} className="group bg-panel">
                <Link href={`/services/${s.slug}`} className="block p-7">
                  <div className="flex items-center justify-between">
                    <Icon size={22} strokeWidth={1.5} className="text-blue-soft" aria-hidden />
                    <span className="legend">0{i + 1}</span>
                  </div>
                  <h2 className="font-display mt-6 text-xl font-semibold text-ink">{s.name}</h2>
                  <p className="mt-2 text-[0.9rem] font-medium text-blue-soft">{s.tagline}</p>
                  <p className="mt-3 text-sm leading-relaxed text-mute">{s.summary}</p>
                  <span className="legend mt-6 inline-flex items-center gap-1 text-blue-soft">
                    Service page <ArrowUpRight size={12} />
                  </span>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </Section>

      <Section index="02" label="All services" title="Complete service catalogue." wide>
        <div className="grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {rest.map((s, i) => (
            <Reveal key={s.slug} delay={(i % 8) * 0.03} className="group bg-panel">
              <Link href={`/services/${s.slug}`} className="block h-full p-6">
                <div className="flex items-center justify-between">
                  <span className="legend legend-live">{String(i + 7).padStart(2, "0")}</span>
                  <ArrowUpRight size={14} className="text-dim transition-colors group-hover:text-blue-soft" />
                </div>
                <h2 className="font-display mt-5 text-[1rem] font-semibold leading-snug text-ink">
                  {s.name}
                </h2>
                <p className="mt-2 text-[0.82rem] leading-relaxed text-mute">{s.tagline}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>

      <ConceptCards />
      <ContactBand
        title="Not sure which service you need?"
        body="Describe the business problem. We will map it to the smallest scope that solves it — sometimes that is a service you did not expect."
      />
    </>
  );
}
