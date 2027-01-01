import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SERVICE_MAP } from "@/lib/content";
import { ServiceLanding } from "@/components/site/ServiceLanding";
import { seo } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ flagship: string }>;
}): Promise<Metadata> {
  const { flagship } = await params;
  const service = SERVICE_MAP.get(flagship);
  if (!service) return {};
  return seo({
    title: `${service.name} | ${service.tagline}`,
    description: service.summary,
    path: `/${flagship}`,
    keywords: [service.name, "ABHYNEXX TECH", ...service.stack.slice(0, 4)],
  });
}

/** Flagship capability pages live at their own top-level URLs:
 *  /ai-solutions, /software-development, /web-development,
 *  /app-development, /enterprise-solutions, /cloud-solutions
 */
export default async function FlagshipPage({
  params,
}: {
  params: Promise<{ flagship: string }>;
}) {
  const { flagship } = await params;
  const service = SERVICE_MAP.get(flagship);
  if (!service) notFound();
  return <ServiceLanding service={service} />;
}
