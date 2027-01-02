import { ServiceFan } from "@/components/home/Showcase";
import type { Metadata } from "next";
import { PageHeader } from "@/components/site/PageHeader";
import { Section } from "@/components/site/Section";
import { Reveal } from "@/components/site/Reveal";
import { ContactBand } from "@/components/site/ContactBand";
import { EnquiryForm } from "@/components/site/EnquiryForm";
import { seo } from "@/lib/seo";
import { Check, Handshake, Percent, ShieldCheck } from "lucide-react";

export const metadata: Metadata = seo({
  title: "Partnerships",
  description:
    "Partner with ABHYNEXX TECH: referral, reseller, technology alliances and delivery partnerships with transparent commission tracking and shared pipeline visibility.",
  path: "/partnerships",
  keywords: ["technology partnership", "referral partner programme", "software alliance"],
});

const TIERS = [
  { h: "Referral", b: "Introduce qualified opportunities. Commission is recorded against every closed engagement.", rate: "Up to 10%" },
  { h: "Reseller", b: "Bundle ABHYNEXX products with your service and manage billing for your accounts.", rate: "Up to 20%" },
  { h: "Technology alliance", b: "Certified integrations, joint reference architectures and co-sell motions.", rate: "Negotiated" },
  { h: "Delivery partner", b: "Co-deliver engagements under our engineering standards and review bar.", rate: "Statement of work" },
];

const WORKFLOW = [
  { k: "01", h: "Onboarding", b: "Company profile, capability mapping, commercial terms and NDA." },
  { k: "02", h: "Enablement", b: "Product walkthrough, security brief, pricing and collateral." },
  { k: "03", h: "Opportunity", b: "Joint qualification with clear ownership recorded in the CRM." },
  { k: "04", h: "Delivery", b: "We deliver under the agreed model; you stay visible to the client." },
  { k: "05", h: "Settlement", b: "Commission computed from verified payments and shown in your portal." },
];

export default function PartnershipsPage() {
  return (
    <>
      <PageHeader
        index="/ 11"
        label="Partnerships"
        title="Grow together, settle transparently."
        lede="A partner programme with recorded ownership at every stage — referrals, reselling, technology alliances and co-delivery, with commission calculated from verified payments rather than estimates."
        crumbs={[{ label: "Partnerships" }]}
      />

      <Section index="01" label="Tiers" title="Four ways to partner." wide>
        <div className="grid gap-px border border-line bg-line sm:grid-cols-2 xl:grid-cols-4">
          {TIERS.map((t, i) => (
            <Reveal key={t.h} className="flex flex-col bg-panel p-7">
              <span className="legend legend-live">{String(i + 1).padStart(2, "0")}</span>
              <h2 className="font-display mt-4 text-[1.1rem] font-semibold text-ink">{t.h}</h2>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-mute">{t.b}</p>
              <p className="mt-5 border-t border-line pt-4 font-mono text-[0.8rem] text-blue-soft">{t.rate}</p>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section index="02" label="How it works" title="The partner workflow." wide>
        <ol className="grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-5">
          {WORKFLOW.map((w) => (
            <Reveal key={w.k} className="bg-panel p-6">
              <span className="legend legend-live">{w.k}</span>
              <h3 className="font-display mt-4 text-[0.98rem] font-semibold text-ink">{w.h}</h3>
              <p className="mt-2 text-[0.84rem] leading-relaxed text-mute">{w.b}</p>
            </Reveal>
          ))}
        </ol>
        <div className="mt-8 grid gap-px border border-line bg-line sm:grid-cols-3">
          {[
            { icon: Handshake, h: "Named ownership", b: "Every opportunity records who sourced it and who delivers it." },
            { icon: Percent, h: "Commission from verified payments", b: "Settlement is computed only after a payment is verified server-side." },
            { icon: ShieldCheck, h: "Security reviewed", b: "Partners complete a security brief before accessing shared material." },
          ].map((c) => (
            <Reveal key={c.h} className="bg-panel p-6">
              <c.icon size={16} className="text-blue-soft" aria-hidden />
              <h3 className="font-display mt-4 text-[1rem] font-semibold text-ink">{c.h}</h3>
              <p className="mt-2 text-sm leading-relaxed text-mute">{c.b}</p>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section index="03" label="What partners get" title="Included in the programme." wide>
        <div className="grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {[
            "Partner dashboard with referrals and commission records",
            "Deal registration with conflict protection",
            "Product and platform enablement sessions",
            "Joint solution collateral and reference architectures",
            "Escalation path into delivery and security teams",
            "Quarterly business review with pipeline analytics",
          ].map((p) => (
            <Reveal key={p} className="flex items-start gap-3 bg-panel p-5 text-sm text-mute">
              <Check size={15} className="mt-0.5 shrink-0 text-good" /> {p}
            </Reveal>
          ))}
        </div>
      </Section>

      <section className="border-t border-line px-5 py-16 sm:px-8 lg:px-12">
        <div className="mx-auto grid max-w-[1360px] gap-10 lg:grid-cols-[1fr_1.15fr]">
          <div>
            <span className="legend legend-live">04 / Apply</span>
            <h2 className="h-display mt-4 text-[1.9rem] leading-[1.05] text-ink sm:text-[2.4rem]">
              Become a partner.
            </h2>
            <p className="mt-5 max-w-md text-[0.95rem] leading-relaxed text-mute">
              Tell us about your company, your clients and the tier you are aiming for. We respond
              with terms, enablement dates and a named alliance manager.
            </p>
            <ul className="mt-7 space-y-3">
              {["Onboarding within 10 business days", "Commission tracked against verified payments", "NDA before any client detail is shared"].map((i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-mute">
                  <Check size={14} className="mt-0.5 shrink-0 text-good" /> {i}
                </li>
              ))}
            </ul>
          </div>
          <EnquiryForm source="partnership" heading="Partnership enquiry" service="Partnership" />
        </div>
      </section>

      <ServiceFan />
      <ContactBand />
    </>
  );
}
