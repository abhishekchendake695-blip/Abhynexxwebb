import { SiteNav, SiteFooter } from "@/components/site/ThemeShell";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <div className="intro" aria-hidden="true">
        <span className="intro-orbit" />
        <p className="intro-name">ABHYNEXX TECH</p>
      </div>
      <SiteNav />
      <main className="flex-1">{children}</main>
      <SiteFooter />
    </div>
  );
}
