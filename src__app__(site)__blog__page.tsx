import type { Metadata } from "next";
import { PageHeader } from "@/components/site/PageHeader";
import { ContactBand } from "@/components/site/ContactBand";
import { seo } from "@/lib/seo";

export const metadata: Metadata = seo({
  title: "Blog",
  description: "Articles about software, AI and delivery.",
  path: "/blog",
  keywords: ["ABHYNEXX TECH blog"],
});

export default function Page() {
  return (
    <>
      <PageHeader index="/" label="Blog" title="Notes from the build." lede="Articles about software, AI and delivery." crumbs={[{ label: "Blog" }]} />
      <ContactBand title="Get in touch" body="No articles are published yet." />
    </>
  );
}
