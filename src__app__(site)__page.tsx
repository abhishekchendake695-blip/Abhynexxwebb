import { Showcase, SplitLines } from "@/components/home/Showcase";
import { GlowArt } from "@/components/home/GlowArt";
import { PhotoStory } from "@/components/home/PhotoStory";
import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { HomeBody } from "@/components/home/HomeBody";
import { seo, ORG_SCHEMA, JsonLd } from "@/lib/seo";

export const metadata: Metadata = seo({
  title: "ABHYNEXX TECH — Innovating Business. Empowering the Future.",
  description:
    "ABHYNEXX TECH is a global technology company delivering enterprise software, AI solutions, autonomous agents, business automation and scalable SaaS products for organisations worldwide.",
  path: "/",
  keywords: [
    "ABHYNEXX TECH",
    "enterprise software development company",
    "AI solutions provider",
    "SaaS product development",
    "business automation",
    "ERP CRM development",
    "cloud and DevOps services",
  ],
});

export default function HomePage() {
  return (
    <>
      <JsonLd data={ORG_SCHEMA} />
      <div className="herowrap"><Hero /><SplitLines /></div>
      <GlowArt />
      <Showcase />
      <PhotoStory />
      <HomeBody />
    </>
  );
}
