import type { Metadata } from "next";
import { PageHeader } from "@/components/site/PageHeader";
import { ContactBand } from "@/components/site/ContactBand";
import { seo } from "@/lib/seo";

export const metadata: Metadata = seo({
  title: "Careers",
  description: "Careers at ABHYNEXX TECH.",
  path: "/careers",
  keywords: ["ABHYNEXX TECH careers"],
});

export default function Page() {
  return (
    <>
      <PageHeader index="/" label="Careers" title="Build systems that reach production." lede="Careers at ABHYNEXX TECH." crumbs={[{ label: "Careers" }]} />
      <ContactBand title="Get in touch" body="Send your profile to us through the contact page." />
    </>
  );
}
