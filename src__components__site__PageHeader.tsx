import Link from "next/link";
import { ChevronRight, ArrowUpRight } from "lucide-react";
import { Reveal } from "./Reveal";

function visual(label: string) {
  if (/product|pricing|case|portfolio/i.test(label)) return "dashboard";
  if (/doc|career|intern|blog/i.test(label)) return "code";
  if (/service|privacy|terms/i.test(label)) return "cloud";
  return "network";
}

export function PageHeader({
  index,
  label,
  title,
  lede,
  crumbs = [],
  aside,
}: {
  index: string;
  label: string;
  title: React.ReactNode;
  lede?: React.ReactNode;
  crumbs?: { label: string; href?: string }[];
  aside?: React.ReactNode;
}) {
  return (
    <header className="relative overflow-hidden border-b border-line">
      <div className="grid-lines pointer-events-none absolute inset-0 opacity-[0.35]" aria-hidden />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 90% at 8% 0%, var(--c-glow) 0%, transparent 55%)",
        }}
        aria-hidden
      />
      <div className="relative mx-auto max-w-[1560px] px-5 pb-14 pt-12 sm:px-8 lg:px-12 lg:pb-20 lg:pt-16">
        {crumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-7 flex flex-wrap items-center gap-2">
            <Link href="/" className="legend transition-colors hover:text-blue-soft">Home</Link>
            {crumbs.map((c, i) => (
              <span key={c.label} className="flex items-center gap-2">
                <ChevronRight size={12} className="text-dim" />
                {c.href ? (
                  <Link href={c.href} className="legend transition-colors hover:text-blue-soft">{c.label}</Link>
                ) : (
                  <span className="legend legend-live">{c.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}

        <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr] lg:items-end">
          <div>
            <div className="flex items-center gap-3">
              <span className="legend legend-live">{index}</span>
              <span className="legend">{label}</span>
            </div>
            <Reveal>
              <h1 className="h-display mt-5 max-w-[19ch] text-[2.3rem] leading-[1.0] text-ink sm:text-[3.1rem] lg:text-[3.7rem]">
                {title}
              </h1>
            </Reveal>
            {lede && (
              <Reveal delay={0.07}>
                <p className="mt-6 max-w-2xl text-[1rem] leading-relaxed text-mute sm:text-[1.06rem]">
                  {lede}
                </p>
              </Reveal>
            )}
          </div>
          {aside && <div className="lg:justify-self-end">{aside}</div>}
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`/visuals/${visual(label)}.svg`} alt="" className="mt-10 aspect-[2.2] w-full rounded-2xl object-cover lg:aspect-[3.6]" />
      </div>
    </header>
  );
}

export function Crumb({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((i) => (
        <span key={i.label} className="legend">
          {i.href ? <Link href={i.href} className="hover:text-blue-soft">{i.label}</Link> : i.label}
        </span>
      ))}
    </div>
  );
}

export function BackLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="legend inline-flex items-center gap-1.5 transition-colors hover:text-blue-soft">
      <ArrowUpRight size={12} className="rotate-180" /> {children}
    </Link>
  );
}
