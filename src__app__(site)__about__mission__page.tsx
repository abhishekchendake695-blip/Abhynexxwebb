import type { Metadata } from "next";
import { PageHeader } from "@/components/site/PageHeader";
import { Section } from "@/components/site/Section";
import { Reveal } from "@/components/site/Reveal";
import { ContactBand } from "@/components/site/ContactBand";
import { seo } from "@/lib/seo";
import { Check } from "lucide-react";

export const metadata: Metadata = seo({
  title: "Company Mission",
  description:
    "The ABHYNEXX TECH mission: deliver enterprise software, AI and automation that businesses can trust — verified, secure, documented and handed over in full.",
  path: "/about/mission",
  keywords: ["ABHYNEXX TECH mission", "technology delivery mission"],
});

const COMMITMENTS = [
  { h: "Deliver working systems", b: "Every engagement ends with software running in production, not a demonstration." },
  { h: "Verify before we claim", b: "No metric, testimonial or integration is published until it has been tested or confirmed by the client." },
  { h: "Protect the data we hold", b: "Tenant isolation, least privilege, hashed secrets and audit trails on by default." },
  { h: "Transfer capability", b: "Documentation, training and runbooks so your team can operate and extend the system." },
  { h: "Meet the schedule we set", b: "Weekly written status, visible risks and re-planning before dates slip, not after." },
  { h: "Leave nothing undocumented", b: "Architecture decision records, schema documentation and API contracts ship with the code." },
];

const PILLARS = [
  { k: "For clients", b: "Systems that fit the business, delivered on a schedule that can be tracked weekly, with the source and the knowledge transferred at the end." },
  { k: "For partners", b: "A referral and delivery model with transparent commission records, shared pipelines and clear ownership of every handover." },
  { k: "For employees", b: "Architect-led teams, a documented engineering bar, and work that ships to real users rather than to a backlog." },
  { k: "For the industry", b: "Open standards, honest status reporting, and AI systems that can be audited by the people affected by them." },
];

export default function MissionPage() {
  return (
    <>
      <PageHeader
        index="/ 02.2"
        label="Company mission"
        title="Build technology businesses can trust with their operations."
        lede="We exist to turn complex operational reality into software that is secure, documented, measurable and genuinely owned by the people who run it."
        crumbs={[{ label: "About", href: "/about" }, { label: "Mission" }]}
      />

      <Section index="01" label="Commitments" title="Six commitments, in writing." wide>
        <div className="grid gap-px border border-line bg-line sm:grid-cols-2 xl:grid-cols-3">
          {COMMITMENTS.map((c, i) => (
            <Reveal key={c.h} className="bg-panel p-7">
              <div className="flex items-center gap-3">
                <span className="legend legend-live">{String(i + 1).padStart(2, "0")}</span>
                <Check size={15} className="text-good" aria-hidden />
              </div>
              <h3 className="font-display mt-5 text-[1.05rem] font-semibold text-ink">{c.h}</h3>
              <p className="mt-3 text-sm leading-relaxed text-mute">{c.b}</p>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section
        index="02"
        label="Stakeholders"
        title="Who the mission is for."
        lede="The same commitment reads differently depending on where you stand."
      >
        <div className="grid gap-px border border-line bg-line lg:grid-cols-2">
          {PILLARS.map((p) => (
            <Reveal key={p.k} className="bg-panel p-7">
              <span className="legend legend-live">{p.k}</span>
              <p className="mt-4 text-[0.95rem] leading-relaxed text-ink">{p.b}</p>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section index="03" label="Non-negotiables" title="What we will not do." wide>
        <div className="grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {[
            "Publish statistics we cannot evidence",
            "Publish testimonials without client confirmation",
            "Simulate a successful payment",
            "Expose one tenant's data to another",
            "Ship a form without server-side validation",
            "Bypass authorisation for visual convenience",
          ].map((n) => (
            <Reveal key={n} className="flex items-start gap-3 bg-panel p-5 text-sm text-mute">
              <span className="mt-1.5 h-2 w-2 shrink-0 bg-bad" aria-hidden />
              {n}
            </Reveal>
          ))}
        </div>
      </Section>

      <ContactBand
        title="Work with a team that signs up to this."
        body="Send us the problem, the constraint and the deadline. We will tell you honestly what it takes."
      />
    </>
  );
}
