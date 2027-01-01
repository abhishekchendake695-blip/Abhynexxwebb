import type { Metadata } from "next";

export const SITE = {
  name: "ABHYNEXX TECH",
  tagline: "Innovating Business. Empowering the Future.",
  domain: "https://abhynexx.tech",
  description:
    "ABHYNEXX TECH is a global technology company building enterprise software, AI products, intelligent automation and scalable SaaS platforms for businesses worldwide.",
  locale: "en_IN",
} as const;

type SeoInput = {
  title: string;
  description: string;
  path?: string;
  keywords?: string[];
  image?: string;
  noIndex?: boolean;
  type?: "website" | "article";
};

/** Page-level SEO: title, canonical URL, Open Graph and Twitter card. */
export function seo({
  title,
  description,
  path = "",
  keywords = [],
  image = "images/hero.jpg",
  noIndex = false,
  type = "website",
}: SeoInput): Metadata {
  const url = `${SITE.domain}${path}`;
  const fullTitle =
    title === SITE.name || title.includes(SITE.name) ? title : `${title} | ${SITE.name}`;
  return {
    title: fullTitle,
    description,
    keywords: keywords.length ? keywords : undefined,
    alternates: { canonical: url },
    robots: noIndex ? { index: false, follow: false } : undefined,
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: SITE.name,
      locale: SITE.locale,
      type,
      images: [{ url: `${SITE.domain}/${image}`, width: 1536, height: 1024, alt: fullTitle }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [`${SITE.domain}/${image}`],
    },
  };
}

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export const ORG_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE.name,
  url: SITE.domain,
  slogan: SITE.tagline,
  description: SITE.description,
  areaServed: "Worldwide",
  knowsAbout: [
    "Enterprise Software Development",
    "Artificial Intelligence",
    "SaaS Platforms",
    "Business Process Automation",
    "Cloud Engineering",
  ],
};
