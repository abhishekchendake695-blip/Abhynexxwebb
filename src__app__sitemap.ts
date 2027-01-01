import type { MetadataRoute } from "next";
import { SITE } from "@/lib/seo";
import { SERVICES } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticRoutes = [
    "",
    "/about",
    "/about/vision",
    "/about/mission",
    "/about/leadership",
    "/services",
    "/products",
    "/ai-solutions",
    "/software-development",
    "/web-development",
    "/app-development",
    "/enterprise-solutions",
    "/cloud-solutions",
    "/portfolio",
    "/case-studies",
    "/industries",
    "/pricing",
    "/careers",
    "/internships",
    "/partnerships",
    "/contact",
    "/blog",
    "/faq",
    "/privacy",
    "/terms",
  ].map((path) => ({
    url: `${SITE.domain}${path}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : 0.7,
  }));

  const serviceRoutes = SERVICES.map((s) => ({
    url: `${SITE.domain}/services/${s.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  return [...staticRoutes, ...serviceRoutes];
}
