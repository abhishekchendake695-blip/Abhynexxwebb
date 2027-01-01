import type { Metadata } from "next";
import { PageHeader } from "@/components/site/PageHeader";
import { Section } from "@/components/site/Section";
import { Reveal } from "@/components/site/Reveal";
import { ContactBand } from "@/components/site/ContactBand";
import { seo } from "@/lib/seo";

export const metadata: Metadata = seo({
  title: "Company Vision",
  description:
    "The ABHYNEXX TECH vision: every business, whatever its size, running on intelligent systems it owns and understands — with AI that is grounded, measured and accountable.",
  path: "/about/vision",
  keywords: ["ABHYNEXX TECH vision", "technology company vision", "AI-first business systems"],
});

const HORIZONS = [
  {
    k: "Near",
    title: "Every engagement ships production software",
    body: "No pilots that never leave the lab. Each project lands in the client's own repositories with tests, monitoring and runbooks — usable the day we hand it over.",
    measures: ["First production release inside 12 weeks", "Zero unrunbooked handovers", "Rollback rehearsed before every launch"],
  },
  {
    k: "Mid",
    title: "Intelligence is a layer, not a feature",
    body: "Retrieval, agents and evaluation become infrastructure every product draws on — metered per team, traced per decision and governed by the same access rules as the data it reads.",
    measures: ["100% of model calls traced and metered", "Golden-set evaluation gating every release", "Tenant data never used for training without consent"],
  },
  {
    k: "Far",
    title: "Businesses run on systems they can explain",
    body: "Operations become legible: every process has an owner, every decision has an audit trail, and every automated action can be replayed and explained to the person accountable for it.",
    measures: ["Full audit coverage on sensitive entities", "Documented data lineage per metric", "Client teams operating platforms independently"],
  },
];

export default function VisionPage() {
  return (
    <>
      <PageHeader
        index="/ 02.1"
        label="Company vision"
        title="Businesses that run on systems they own and understand."
        lede="Our vision is a world where intelligent software is not a black box bought by the month, but an asset a company can inspect, extend and hand to the next generation of its own team."
        crumbs={[{ label: "About", href: "/about" }, { label: "Vision" }]}
      />

      <Section
        index="01"
        label="Direction"
        title="Three horizons, each with a test."
        lede="A vision without measures is a slogan. Each horizon carries the indicators we hold ourselves to."
      >
        <div className="space-y-px border border-line bg-line">
          {HORIZONS.map((h, i) => (
            <Reveal key={h.k} className="grid gap-6 bg-panel p-7 lg:grid-cols-[140px_1.3fr_1fr]">
              <div>
                <span className="legend legend-live">0{i + 1}</span>
                <p className="font-display mt-2 text-lg font-semibold text-ink">{h.k}</p>
              </div>
              <div>
                <h3 className="font-display text-[1.15rem] font-semibold leading-snug text-ink">{h.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-mute">{h.body}</p>
              </div>
              <ul className="space-y-2.5 border-l border-line pl-5 lg:pl-6">
                {h.measures.map((m) => (
                  <li key={m} className="flex items-start gap-2 font-mono text-[0.76rem] leading-relaxed text-dim">
                    <span className="mt-1.5 h-1 w-1 shrink-0 bg-blue" />
                    {m}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section index="02" label="Beliefs" title="What we believe about technology." wide>
        <div className="grid gap-px border border-line bg-line sm:grid-cols-2 xl:grid-cols-4">
          {[
            { h: "Ownership beats dependency", b: "A platform you cannot export yourself from is a liability dressed as a service." },
            { h: "AI must be accountable", b: "If a model's output cannot be traced to a source, it is not ready to act on your behalf." },
            { h: "Accessibility is quality", b: "Interfaces that fail keyboard and screen-reader users fail everyone eventually." },
            { h: "Boring technology, aggressively", b: "Novelty is spent where it differentiates, not where it risks the business." },
          ].map((b) => (
            <Reveal key={b.h} className="bg-panel p-6">
              <h3 className="font-display text-[1rem] font-semibold text-ink">{b.h}</h3>
              <p className="mt-3 text-sm leading-relaxed text-mute">{b.b}</p>
            </Reveal>
          ))}
        </div>
      </Section>

      <ContactBand
        title="Building toward the same future?"
        body="Whether you are a client, a partner or an engineer — if you care about systems that outlast their authors, we should talk."
      />
    </>
  );
}
