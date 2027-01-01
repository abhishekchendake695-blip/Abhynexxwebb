import type { Metadata } from "next";
import { PageHeader } from "@/components/site/PageHeader";
import { Section } from "@/components/site/Section";
import { Reveal } from "@/components/site/Reveal";
import { EnquiryForm } from "@/components/site/EnquiryForm";
import { seo, JsonLd } from "@/lib/seo";
import { Mail, MapPin, Clock, ShieldCheck } from "lucide-react";

export const metadata: Metadata = seo({
  title: "Contact",
  description:
    "Contact ABHYNEXX TECH for enterprise software, AI, automation and SaaS engagements. Scoped response with an approach and estimate within two business days.",
  path: "/contact",
  keywords: ["contact ABHYNEXX TECH", "request a quote", "software development enquiry"],
});

const CHANNELS = [
  { icon: Mail, h: "New engagements", v: "engagements@abhynexx.tech", n: "Scoped response within two business days." },
  { icon: ShieldCheck, h: "Security & privacy", v: "security@abhynexx.tech", n: "Vulnerability reports and data requests." },
  { icon: Clock, h: "Support", v: "Console → Support", n: "Ticket SLA depends on your plan." },
  { icon: MapPin, h: "Operations", v: "Distributed · India & worldwide", n: "Delivery across time zones with overlap windows." },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        index="/ 03"
        label="Contact"
        title="Start with the problem, not the pitch."
        lede="Tell us what the business needs to do, what is in the way and when it has to work. You will get a real answer from an architect — including when the right answer is a smaller scope than you asked for."
        crumbs={[{ label: "Contact" }]}
      />

      <Section index="01" label="Enquiry" title="Send us the brief." wide>
        <div className="grid gap-8 lg:grid-cols-[1.35fr_1fr]">
          <EnquiryForm source="contact" />
          <div className="space-y-px bg-line">
            {CHANNELS.map((c) => (
              <Reveal key={c.h} className="bg-panel p-6">
                <div className="flex items-start gap-3">
                  <c.icon size={16} className="mt-0.5 shrink-0 text-blue-soft" aria-hidden />
                  <div>
                    <h3 className="legend">{c.h}</h3>
                    <p className="mt-2 font-mono text-[0.86rem] text-ink">{c.v}</p>
                    <p className="mt-1.5 text-[0.8rem] leading-relaxed text-mute">{c.n}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      <Section index="02" label="Process" title="What happens after you send it." wide>
        <ol className="grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {[
            { h: "Acknowledgement", b: "Immediate confirmation with a reference you can quote." },
            { h: "Architect review", b: "A solutions architect reads the brief and checks fit." },
            { h: "Scoped response", b: "Approach, team shape, risks and an estimate within two business days." },
            { h: "Discovery sprint", b: "A paid one-to-two week sprint producing a data model and delivery plan." },
          ].map((s, i) => (
            <Reveal key={s.h} className="bg-panel p-6">
              <span className="legend legend-live">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="font-display mt-4 text-[1rem] font-semibold text-ink">{s.h}</h3>
              <p className="mt-2 text-sm leading-relaxed text-mute">{s.b}</p>
            </Reveal>
          ))}
        </ol>
      </Section>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ContactPage",
          name: "Contact ABHYNEXX TECH",
          about: "Enterprise software, AI and SaaS engagements",
        }}
      />
    </>
  );
}
