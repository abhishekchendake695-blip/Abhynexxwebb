import type { Metadata } from "next";
import { PageHeader } from "@/components/site/PageHeader";
import { Section } from "@/components/site/Section";
import { ContactBand } from "@/components/site/ContactBand";
import { seo, JsonLd } from "@/lib/seo";
import { PRIVACY } from "@/lib/content";

export const metadata: Metadata = seo({
  title: "Privacy Policy",
  description:
    "How ABHYNEXX TECH collects, uses, stores and protects personal data across the website, console, customer portal and partner portal — including retention, processors and your rights.",
  path: "/privacy",
  keywords: ["privacy policy", "data protection", "ABHYNEXX TECH privacy"],
});

export default function PrivacyPage() {
  return (
    <>
      <PageHeader
        index="/ 15"
        label="Legal"
        title="Privacy Policy."
        lede="This policy covers the ABHYNEXX TECH website, console, customer portal, partner portal and associated support channels."
        crumbs={[{ label: "Privacy Policy" }]}
        aside={
          <div className="border border-line bg-panel p-5">
            <span className="legend legend-live">Document control</span>
            <ul className="mt-3 space-y-2 font-mono text-[0.76rem] text-mute">
              <li>Version · 1.0</li>
              <li>Effective · 01 Jan 2026</li>
              <li>Review · Annual</li>
            </ul>
          </div>
        }
      />

      <Section index="01" label="Policy" title="The terms.">
        <div className="max-w-3xl">
          {PRIVACY.map((s) => (
            <article key={s.h} className="border-b border-line py-7 first:pt-0">
              <h2 className="font-display text-[1.12rem] font-semibold text-ink">{s.h}</h2>
              <p className="mt-3 text-[0.94rem] leading-relaxed text-mute">{s.p}</p>
            </article>
          ))}
        </div>
      </Section>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: "Privacy Policy — ABHYNEXX TECH",
          dateModified: "2026-01-01",
        }}
      />

      <ContactBand
        title="Raise a data request."
        body="Access, correction, export and deletion requests are handled through a support ticket with identity verification."
      />
    </>
  );
}
