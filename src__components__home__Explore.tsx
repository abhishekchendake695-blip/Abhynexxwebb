import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PRODUCTS, INDUSTRIES, METHODOLOGY, TECH_STACK } from "@/lib/content";
import { slug } from "@/lib/explore";

const to = (kind: string, name: string) => `/explore/${kind}-${slug(name)}`;

function Card({ href, tag, title, text }: { href: string; tag?: string; title: string; text: string }) {
  return (
    <Link href={href} className="xcard">
      {tag && <small>{tag}</small>}
      <h3>{title}</h3>
      <p>{text}</p>
      <ArrowUpRight size={18} aria-hidden />
    </Link>
  );
}

export function Products() {
  return (
    <div className="xgrid">
      {PRODUCTS.map((p) => <Card key={p.slug} href={to("product", p.name)} tag={p.category} title={p.name} text={p.summary} />)}
    </div>
  );
}

export function Industries() {
  return (
    <div className="xgrid">
      {INDUSTRIES.map((i) => <Card key={i.slug} href={to("industry", i.name)} title={i.name} text={i.note} />)}
    </div>
  );
}

export function Steps() {
  return (
    <ol className="timeline">
      {METHODOLOGY.map((m) => (
        <li key={m.step}>
          <span>{m.step}</span>
          <Card href={to("stage", m.name)} title={m.name} text={m.detail} />
        </li>
      ))}
    </ol>
  );
}

export function Stack() {
  return (
    <div className="stack">
      {TECH_STACK.map((g) => (
        <div key={g.group}>
          <h3>{g.group}</h3>
          <div className="chips">
            {g.items.map((n) => <Link key={n} href={to("technology", n)}>{n}</Link>)}
          </div>
        </div>
      ))}
    </div>
  );
}
