import type { Metadata } from "next";
import { PageHeader } from "@/components/site/PageHeader";
import { ContactBand } from "@/components/site/ContactBand";
import { seo } from "@/lib/seo";

export const metadata: Metadata = seo({
  title: "Internships",
  description: "Internships at ABHYNEXX TECH.",
  path: "/internships",
  keywords: ["ABHYNEXX TECH internships"],
});

export default function Page() {
  return (
    <>
      <PageHeader index="/" label="Internships" title="Learn by building." lede="Internships at ABHYNEXX TECH." crumbs={[{ label: "Internships" }]} />
      <ContactBand title="Get in touch" body="Send your profile to us through the contact page." />
    </>
  );
}
