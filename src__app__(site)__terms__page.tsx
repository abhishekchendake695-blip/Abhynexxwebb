import type { Metadata } from "next";
import { PageHeader } from "@/components/site/PageHeader";
import { Section } from "@/components/site/Section";
import { ContactBand } from "@/components/site/ContactBand";
import { seo, JsonLd } from "@/lib/seo";
import { TERMS } from "@/lib/content";

export const metadata: Metadata = seo({
  title: "Terms and Conditions",
  description:
    "Terms governing use of the ABHYNEXX TECH website, console and SaaS products, including accounts, acceptable use, fees, payment verification, IP, liability and termination.",
  path: "/terms",
  keywords: ["terms and conditions", "SaaS terms", "ABHYNEXX TECH terms"],
});

export default function TermsPage() {
  return (
    <>
      <PageHeader
        index="/ 16"
        label="Legal"
        title="Terms and Conditions."
        lede="These terms govern use of the ABHYNEXX TECH website, console and SaaS products. A signed master services agreement takes precedence for bespoke engineering engagements."
        crumbs={[{ label: "Terms & Conditions" }]}
        aside={
          <div className="border border-line bg-panel p-5">
            <span className="legend legend-live">Document control</span>
            <ul className="mt-3 space-y-2 font-mono text-[0.76rem] text-mute">
              <li>Version · 1.0</li>
              <li>Effective · 01 Jan 2026</li>
              <li>Governing law · India</li>
            </ul>
          </div>
        }
      />

      <Section index="01" label="Terms" title="The terms.">
        <div className="max-w-3xl">
          {TERMS.map((s) => (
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
          name: "Terms and Conditions — ABHYNEXX TECH",
          dateModified: "2026-01-01",
        }}
      />

      <ContactBand />
    </>
  );
}
