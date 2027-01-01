import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SERVICES, SERVICE_MAP } from "@/lib/content";
import { ServiceLanding } from "@/components/site/ServiceLanding";
import { seo } from "@/lib/seo";

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICE_MAP.get(slug);
  if (!service) return {};
  return seo({
    title: `${service.name} Services`,
    description: `${service.summary.slice(0, 150)} Features, business benefits, technology stack, delivery workflow and a quote request from ABHYNEXX TECH.`,
    path: `/services/${slug}`,
    keywords: [service.name, ...service.stack.slice(0, 4), "ABHYNEXX TECH"],
  });
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = SERVICE_MAP.get(slug);
  if (!service) notFound();
  return <ServiceLanding service={service} />;
}
