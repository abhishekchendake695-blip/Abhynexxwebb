import { Mark } from "@/components/site/Mark";
import { SiteNav, SiteFooter } from "@/components/site/ThemeShell";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <div className="intro" aria-hidden="true">
        <Mark size={112} />
        <p className="intro-name">ABHYNEXX<small>TECH</small></p>
        <span className="intro-line" />
      </div>
      <SiteNav />
      <main className="flex-1">{children}</main>
      <SiteFooter />
    </div>
  );
}
