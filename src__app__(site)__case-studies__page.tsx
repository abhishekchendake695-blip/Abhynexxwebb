import type { Metadata } from "next";
import { PageHeader } from "@/components/site/PageHeader";
import { ContactBand } from "@/components/site/ContactBand";
import { seo } from "@/lib/seo";

export const metadata: Metadata = seo({
  title: "Case Studies",
  description: "Case studies are published after client approval.",
  path: "/case-studies",
  keywords: ["ABHYNEXX TECH case studies"],
});

export default function Page() {
  return (
    <>
      <PageHeader index="/" label="Case Studies" title="Engagements, documented honestly." lede="Case studies are published after client approval." crumbs={[{ label: "Case Studies" }]} />
      <ContactBand title="Get in touch" body="No case studies are published yet." />
    </>
  );
}
