import type { Metadata } from "next";
import { PageHeader } from "@/components/site/PageHeader";
import { Section } from "@/components/site/Section";
import { Reveal } from "@/components/site/Reveal";
import { ContactBand } from "@/components/site/ContactBand";
import { seo } from "@/lib/seo";
import { LEADERSHIP } from "@/lib/content";
import { ShieldCheck } from "lucide-react";

export const metadata: Metadata = seo({
  title: "Leadership",
  description:
    "The ABHYNEXX TECH leadership team owns architecture, applied AI, product design, delivery governance and security accountability.",
  path: "/about/leadership",
  keywords: ["ABHYNEXX TECH leadership", "technology company leadership team"],
});

const ACCOUNTABILITY = [
  { h: "Architecture decisions", b: "Recorded as architecture decision records, reviewed by the principal architect and shared with the client." },
  { h: "Delivery governance", b: "Weekly status, milestone tracking and escalation paths agreed at kickoff." },
  { h: "Security review", b: "Threat model, dependency audit and access review before every production release." },
  { h: "Quality bar", b: "Test coverage on critical paths, accessibility conformance and performance budgets enforced in CI." },
];

export default function LeadershipPage() {
  return (
    <>
      <PageHeader
        index="/ 02.3"
        label="Leadership"
        title="Accountability has a name attached to it."
        lede="Six roles own the decisions that shape every engagement: what gets built, how it is secured, how it is designed and when it ships."
        crumbs={[{ label: "About", href: "/about" }, { label: "Leadership" }]}
      />

      <Section index="01" label="Executive" title="Who owns what." wide>
        <div className="grid gap-px border border-line bg-line md:grid-cols-2 xl:grid-cols-3">
          {LEADERSHIP.map((l, i) => (
            <Reveal key={l.name} delay={(i % 6) * 0.04} className="flex flex-col bg-panel p-7">
              <div className="flex items-center justify-between">
                <span className="legend legend-live">{String(i + 1).padStart(2, "0")}</span>
                <span className="legend">ABHYNEXX</span>
              </div>
              <h2 className="font-display mt-6 text-[1.2rem] font-semibold text-ink">{l.name}</h2>
              <p className="mt-1.5 font-mono text-[0.74rem] uppercase tracking-[0.14em] text-blue-soft">
                {l.role}
              </p>
              <p className="mt-4 flex-1 text-sm leading-relaxed text-mute">{l.bio}</p>
              <div className="mt-5 border-t border-line pt-4">
                <span className="legend">Scope</span>
                <p className="mt-1.5 text-[0.84rem] text-ink">{l.scope}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <p className="mt-6 max-w-3xl text-[0.8rem] leading-relaxed text-dim">
          Named leadership profiles are published with the individual's approval; where a role is
          listed without a personal name, the position itself carries the accountability and the
          named holder is shared during engagement kickoff.
        </p>
      </Section>

      <Section
        index="02"
        label="Governance"
        title="How decisions are governed."
        lede="Leadership is not a poster. These are the four controls that make the accountability real."
      >
        <div className="grid gap-px border border-line bg-line sm:grid-cols-2">
          {ACCOUNTABILITY.map((a) => (
            <Reveal key={a.h} className="bg-panel p-7">
              <div className="flex items-center gap-2">
                <ShieldCheck size={15} className="text-good" aria-hidden />
                <h3 className="font-display text-[1rem] font-semibold text-ink">{a.h}</h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-mute">{a.b}</p>
            </Reveal>
          ))}
        </div>
      </Section>

      <ContactBand
        title="Speak directly with the people accountable."
        body="Engagement kickoffs are led by the architect who owns the design and the delivery director who owns the schedule."
      />
    </>
  );
}
