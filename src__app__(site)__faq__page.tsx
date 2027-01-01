import type { Metadata } from "next";
import { PageHeader } from "@/components/site/PageHeader";
import { Section } from "@/components/site/Section";
import { ContactBand } from "@/components/site/ContactBand";
import { Faq } from "@/components/site/Faq";
import { seo, JsonLd } from "@/lib/seo";
import { FAQ } from "@/lib/content";

export const metadata: Metadata = seo({
  title: "FAQ",
  description:
    "Frequently asked questions about working with ABHYNEXX TECH: engagement models, ownership, pricing, data isolation, payment processing, AI usage and support.",
  path: "/faq",
  keywords: ["technology company FAQ", "software development questions"],
});

export default function FaqPage() {
  return (
    <>
      <PageHeader
        index="/ 14"
        label="FAQ"
        title="The questions that come up before signing."
        lede="Straight answers on ownership, pricing, security, AI usage and support — written the way we would answer them on a call."
        crumbs={[{ label: "FAQ" }]}
      />

      <Section index="01" label="Answers" title="Everything, in order." wide>
        <div className="max-w-4xl">
          <Faq />
        </div>
      </Section>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: FAQ.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }}
      />

      <ContactBand
        title="Question not listed?"
        body="Send it through the contact page. If it is a good question, it gets added here."
      />
    </>
  );
}
