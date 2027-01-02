import { ProgressWave } from "@/components/home/Showcase";
import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/site/PageHeader";
import { Section } from "@/components/site/Section";
import { Reveal } from "@/components/site/Reveal";
import { ContactBand } from "@/components/site/ContactBand";
import { seo } from "@/lib/seo";
import { INDUSTRIES } from "@/lib/content";
import { ArrowUpRight } from "lucide-react";

export const metadata: Metadata = seo({
  title: "Portfolio",
  description:
    "Selected ABHYNEXX TECH work across enterprise platforms, AI systems, commerce, mobile applications, automation and cloud engineering.",
  path: "/portfolio",
  keywords: ["technology portfolio", "software project portfolio", "ABHYNEXX TECH work"],
});

const WORK = [
  { t: "Operations control platform", i: "Logistics", img: "images/industry.jpg", b: "Dispatch, proof-of-delivery, client visibility and settlement in one system.", tags: ["Next.js", "PostgreSQL", "Redis"] },
  { t: "AI knowledge workspace", i: "Applied AI", img: "images/ai.jpg", b: "Retrieval-grounded assistant with citations, usage metering and model routing.", tags: ["FastAPI", "pgvector", "LLM APIs"] },
  { t: "Enterprise console", i: "Enterprise", img: "images/panel.jpg", b: "Role-scoped administration across finance, inventory, billing and people.", tags: ["RBAC", "Audit", "React"] },
  { t: "Engineering delivery", i: "Software", img: "images/studio.jpg", b: "Architect-led squads with contract tests, CI gates and canary releases.", tags: ["CI/CD", "Docker", "TypeScript"] },
  { t: "Commerce engine", i: "Retail", img: "images/hero.jpg", b: "Headless catalogue, checkout orchestration and GST-aware invoicing.", tags: ["Next.js", "Payments", "Search"] },
  { t: "Talent and careers", i: "People", img: "images/careers.jpg", b: "Job listings, applications, evaluation pipeline and certificate issuance.", tags: ["Portals", "Documents", "Workflow"] },
];

export default function PortfolioPage() {
  return (
    <>
      <PageHeader
        index="/ 05"
        label="Portfolio"
        title="Systems in the field."
        lede="A selection of the kinds of systems we build. Detailed engagement records — with client-approved outcomes — live in the case studies library."
        crumbs={[{ label: "Portfolio" }]}
      />

      <Section index="01" label="Selected work" title="What we have built." wide>
        <div className="grid gap-px border border-line bg-line md:grid-cols-2 xl:grid-cols-3">
          {WORK.map((w, i) => (
            <Reveal key={w.t} delay={(i % 6) * 0.04} className="group flex flex-col bg-panel">
              <div className="relative h-48 overflow-hidden">
                <img
                  src={w.img}
                  alt={`${w.i} — ${w.t}`}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-panel via-panel/25 to-transparent" />
                <span className="legend absolute left-5 top-4 border border-line bg-void/80 px-2 py-1 backdrop-blur">
                  {w.i}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h2 className="font-display text-lg font-semibold text-ink">{w.t}</h2>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-mute">{w.b}</p>
                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {w.tags.map((t) => (
                    <li key={t} className="border border-line px-2 py-1 font-mono text-[0.66rem] text-dim">
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section index="02" label="Case studies" title="Engagements with the detail." lede="Challenge, approach, outcome and — where the client has confirmed them — verified metrics.">
        <div className="flex flex-wrap gap-3">
          <Link href="/case-studies" className="key key-primary">Case studies <ArrowUpRight size={13} /></Link>
          <Link href="/industries" className="key">Industries we serve</Link>
        </div>
      </Section>

      <Section index="03" label="Industries" title="Where the work lands." wide>
        <div className="grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {INDUSTRIES.map((i) => (
            <Reveal key={i.slug} className="bg-panel p-5">
              <h3 className="font-display text-[0.92rem] font-semibold text-ink">{i.name}</h3>
              <p className="mt-2 text-[0.8rem] leading-relaxed text-mute">{i.note}</p>
            </Reveal>
          ))}
        </div>
      </Section>

      <ProgressWave />
      <ContactBand />
    </>
  );
}
