import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/site/PageHeader";
import { Section } from "@/components/site/Section";
import { Reveal } from "@/components/site/Reveal";
import { ContactBand } from "@/components/site/ContactBand";
import { Faq } from "@/components/site/Faq";
import { seo, JsonLd } from "@/lib/seo";
import { PLANS, SERVICES } from "@/lib/content";
import { Check, ArrowUpRight } from "lucide-react";

export const metadata: Metadata = seo({
  title: "Pricing",
  description:
    "ABHYNEXX TECH pricing: Free, Starter, Professional, Business and Enterprise plans for the SaaS platform, plus fixed-price and dedicated-squad engagement models for bespoke engineering.",
  path: "/pricing",
  keywords: ["software pricing", "SaaS plans", "enterprise software cost"],
});

const ENGAGEMENTS = [
  { h: "Discovery sprint", p: "Fixed", b: "1–2 weeks. Process mapping, data model, architecture and a fixed-price build plan." },
  { h: "Fixed-price build", p: "Milestone-based", b: "Defined scope, milestone billing, change requests estimated before work starts." },
  { h: "Dedicated squad", p: "Monthly retainer", b: "Architect-led pod with a named delivery manager and a two-week slice cadence." },
  { h: "Managed platform", p: "Subscription", b: "Run the SaaS suite with support, monitoring and an agreed change allowance." },
];

const FAQ_PRICING = [
  { q: "Are AI credits consumed across all products?", a: "Yes. AI credits are metered centrally per organisation, covering chat, agents, workflow AI nodes and content generation. Usage is visible in the console analytics module." },
  { q: "What happens if we exceed a plan limit?", a: "Nothing breaks. The platform records the overage, notifies administrators and offers a plan upgrade or a credit top-up. Entitlements are enforced server-side." },
  { q: "Can we move between plans?", a: "Upgrades take effect immediately with prorated billing. Downgrades take effect at the next renewal so you do not lose entitlements mid-cycle." },
  { q: "Is there a trial?", a: "The Free plan is permanent and Starter includes a 14-day trial. No payment details are required to start." },
  { q: "How are taxes handled?", a: "GST is applied where applicable and shown as a separate line on every invoice. Invoice documents are generated from the billing module." },
  { q: "How is payment verified?", a: "Every transaction is verified server-side against the payment provider signature before it is recorded. Frontend-reported status is never trusted." },
];

export default function PricingPage() {
  return (
    <>
      <PageHeader
        index="/ 08"
        label="Pricing"
        title="Plans for evaluation, growth and scale."
        lede="Subscription pricing for the platform, and three engagement models for bespoke engineering. Every limit below is enforced server-side against your organisation's entitlements."
        crumbs={[{ label: "Pricing" }]}
      />

      <Section index="01" label="Platform plans" title="Choose a plan." wide>
        <div className="grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {PLANS.map((p) => (
            <Reveal
              key={p.slug}
              className={`flex flex-col bg-panel p-6 ${p.highlight ? "ring-1 ring-inset ring-blue/60" : ""}`}
            >
              <div className="flex items-center justify-between">
                <h2 className="font-display text-lg font-semibold text-ink">{p.name}</h2>
                {p.highlight && <span className="legend legend-live">Popular</span>}
              </div>
              <p className="font-display mt-5 text-[1.9rem] font-bold leading-none text-ink">{p.price}</p>
              <p className="legend mt-2">{p.period}</p>
              <p className="mt-3 text-[0.8rem] leading-relaxed text-mute">{p.note}</p>
              <ul className="mt-5 flex-1 space-y-2.5 border-t border-line pt-4">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-[0.8rem] leading-relaxed text-dim">
                    <Check size={12} className="mt-1 shrink-0 text-blue-soft" /> {f}
                  </li>
                ))}
              </ul>
              <Link
                href="/contact"
                className={`key mt-6 justify-center ${p.highlight ? "key-primary" : ""}`}
              >
                {p.slug === "enterprise" ? "Talk to sales" : "Start"}
              </Link>
            </Reveal>
          ))}
        </div>
        <p className="mt-5 max-w-3xl text-[0.8rem] leading-relaxed text-dim">
          Prices exclude applicable taxes. AI credit pools and seat counts are recorded as
          entitlements on your organisation and enforced at the API layer.
        </p>
      </Section>

      <Section
        index="02"
        label="Engagements"
        title="Bespoke engineering models."
        lede="Four ways to buy delivery, depending on how defined the problem is."
      >
        <div className="grid gap-px border border-line bg-line sm:grid-cols-2">
          {ENGAGEMENTS.map((e) => (
            <Reveal key={e.h} className="bg-panel p-7">
              <div className="flex items-center justify-between gap-4">
                <h3 className="font-display text-[1.08rem] font-semibold text-ink">{e.h}</h3>
                <span className="legend legend-live">{e.p}</span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-mute">{e.b}</p>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-8 flex flex-wrap gap-3">
          <Link href="/contact" className="key key-primary">Request a quote <ArrowUpRight size={13} /></Link>
          <Link href="/services" className="key">Browse services</Link>
        </Reveal>
      </Section>

      <Section index="03" label="FAQ" title="Billing questions." wide>
        <div className="max-w-4xl">
          <Faq items={FAQ_PRICING} />
        </div>
      </Section>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Product",
          name: "ABHYNEXX TECH Platform",
          brand: { "@type": "Brand", name: "ABHYNEXX TECH" },
          offers: PLANS.map((p) => ({
            "@type": "Offer",
            name: p.name,
            price: p.price.replace(/[^\d.]/g, "") || "0",
            priceCurrency: "INR",
            availability: "https://schema.org/InStock",
          })),
        }}
      />

      <ContactBand
        title="Need a number for a specific scope?"
        body="Send the brief and we will return an estimate with the assumptions written down — including the ones that would change it."
      />
      <div className="hidden">{SERVICES.length}</div>
    </>
  );
}
