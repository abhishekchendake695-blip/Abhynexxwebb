import type { Metadata, Viewport } from "next";
import { SITE, seo } from "@/lib/seo";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.domain),
  ...seo({
    title: SITE.name,
    description: SITE.description,
    keywords: [
      "technology company",
      "enterprise software development",
      "AI solutions",
      "SaaS platform",
      "business automation",
      "cloud engineering",
      "ABHYNEXX TECH",
    ],
  }),
  icons: { icon: "/icon.svg" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
    { media: "(prefers-color-scheme: light)", color: "#f4f6fb" },
  ],
};

const THEME_INIT = `
(function(){try{
  var t=localStorage.getItem("anx-theme");
  if(!t){t=window.matchMedia("(prefers-color-scheme: light)").matches?"light":"amoled";}
  if(sessionStorage.getItem("anx-intro")){document.documentElement.setAttribute("data-intro","seen");}
  sessionStorage.setItem("anx-intro","1");
  document.documentElement.setAttribute("data-theme",t);
}catch(e){document.documentElement.setAttribute("data-theme","amoled");}})();
`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="amoled" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Sora:wght@500;600;700;800&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
