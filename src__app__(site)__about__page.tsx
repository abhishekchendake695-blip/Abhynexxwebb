import { TeamOrbit } from "@/components/home/Showcase";
import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/site/PageHeader";
import { Section } from "@/components/site/Section";
import { Reveal } from "@/components/site/Reveal";
import { ContactBand } from "@/components/site/ContactBand";
import { seo, JsonLd } from "@/lib/seo";
import { ArrowUpRight } from "lucide-react";

export const metadata: Metadata = seo({
  title: "About",
  description:
    "ABHYNEXX TECH is a global technology company combining enterprise software engineering, applied AI, product design and cloud operations into one delivery organisation.",
  path: "/about",
  keywords: ["about ABHYNEXX TECH", "technology company", "software engineering firm"],
});

const PRINCIPLES = [
  { k: "01", h: "Architecture before code", b: "The data model, the boundaries and the failure modes are decided before a line of interface code is written." },
  { k: "02", h: "Evidence over adjectives", b: "We publish measured outcomes, and we label anything a client has not yet verified as pending." },
  { k: "03", h: "Least privilege everywhere", b: "Access is scoped by role and organisation on the server, for humans and for API keys alike." },
  { k: "04", h: "Own the operational reality", b: "Runbooks, monitoring, backups and rollback plans are part of the deliverable, not a later phase." },
  { k: "05", h: "Design is a system", b: "One design system, one accessibility target, applied consistently across every surface we ship." },
  { k: "06", h: "Leave the client independent", b: "Source, infrastructure and documentation transfer so your team can operate without us." },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        index="/ 02"
        label="About"
        title="A technology company organised like an engineering organisation."
        lede="ABHYNEXX TECH was built around one belief: enterprise technology fails at the boundaries — between systems, between teams and between what was promised and what shipped. We engineer those boundaries deliberately."
        crumbs={[{ label: "About" }]}
        aside={
          <div className="border border-line bg-panel p-5">
            <span className="legend legend-live">Operating model</span>
            <ul className="mt-3 space-y-2 font-mono text-[0.78rem] text-mute">
              <li>Architect-led engagement pods</li>
              <li>Two-week delivery slices</li>
              <li>Shared design system</li>
              <li>Security review on every release</li>
            </ul>
          </div>
        }
      />

      <Section
        index="01"
        label="Company"
        title="Built as one system, not a portfolio of teams."
        lede="Architecture, engineering, applied AI, security, design and delivery operate on the same data spine and the same standards. That is why a website, an ERP, an AI workspace and an automation engine built here behave like products of one company."
      >
        <div className="grid gap-px border border-line bg-line md:grid-cols-2 xl:grid-cols-3">
          {PRINCIPLES.map((p) => (
            <Reveal key={p.k} className="bg-panel p-7">
              <span className="legend legend-live">{p.k}</span>
              <h3 className="font-display mt-4 text-[1.05rem] font-semibold text-ink">{p.h}</h3>
              <p className="mt-3 text-sm leading-relaxed text-mute">{p.b}</p>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section index="02" label="Disciplines" title="The team, by function." wide>
        <div className="grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {[
            { h: "Architecture & Engineering", b: ["Principal software architects", "Senior full-stack engineers", "Database architects", "DevOps engineers"] },
            { h: "Applied Intelligence", b: ["AI research engineers", "RAG and evaluation specialists", "Agent orchestration engineers", "Data analysts"] },
            { h: "Product & Design", b: ["Product designers", "Design system engineers", "Accessibility reviewers", "Content designers"] },
            { h: "Assurance & Operations", b: ["Security engineers", "QA and test engineers", "Delivery managers", "Support engineers"] },
          ].map((d) => (
            <Reveal key={d.h} className="bg-panel p-6">
              <h3 className="font-display text-[1rem] font-semibold text-ink">{d.h}</h3>
              <ul className="mt-4 space-y-2">
                {d.b.map((i) => (
                  <li key={i} className="flex items-start gap-2 text-[0.84rem] text-mute">
                    <span className="mt-1.5 h-1 w-1 shrink-0 bg-blue" />
                    {i}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section index="03" label="Next" title="Go deeper." wide>
        <div className="grid gap-px border border-line bg-line sm:grid-cols-3">
          {[
            { t: "Company Vision", d: "Where ABHYNEXX TECH is heading and how we will know we are getting there.", href: "/about/vision" },
            { t: "Company Mission", d: "The commitment we make to every client, partner and employee.", href: "/about/mission" },
            { t: "Leadership", d: "Who owns architecture, delivery, design and security accountability.", href: "/about/leadership" },
          ].map((c) => (
            <Reveal key={c.t}>
              <Link href={c.href} className="group block h-full bg-panel p-7 transition-colors hover:bg-elev">
                <h3 className="font-display text-lg font-semibold text-ink">{c.t}</h3>
                <p className="mt-3 text-sm leading-relaxed text-mute">{c.d}</p>
                <span className="legend mt-6 inline-flex items-center gap-1 text-blue-soft">
                  Open <ArrowUpRight size={12} className="transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "AboutPage",
          name: "About ABHYNEXX TECH",
          description: "Enterprise software, AI and SaaS engineering company.",
        }}
      />
      <TeamOrbit />
      <ContactBand />
    </>
  );
}
