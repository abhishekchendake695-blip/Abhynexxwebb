import Link from "next/link";
import {
  ArrowUpRight, Brain, Bot, Workflow, Building2, Users, KanbanSquare, GraduationCap, Boxes, Receipt,
  Search, PenTool, LayoutGrid, Hammer, ShieldCheck, Lock, Rocket, Activity,
  Landmark, HeartPulse, ShoppingCart, Factory, Truck, Layers, type LucideIcon,
} from "lucide-react";
import { PRODUCTS, INDUSTRIES, METHODOLOGY, TECH_STACK } from "@/lib/content";
import { slug } from "@/lib/explore";

const to = (kind: string, name: string) => `/explore/${kind}-${slug(name)}`;

/* First matching word decides the icon. */
const ICONS: [RegExp, LucideIcon][] = [
  [/agent/i, Bot], [/\bai\b/i, Brain], [/automation/i, Workflow], [/erp/i, Building2], [/crm/i, Users], [/pulse|\bpm\b/i, KanbanSquare],
  [/edvance|education/i, GraduationCap], [/stock|inventory/i, Boxes], [/billow|billing/i, Receipt],
  [/discovery/i, Search], [/design/i, PenTool], [/architecture/i, LayoutGrid], [/build/i, Hammer], [/verification/i, ShieldCheck], [/hardening/i, Lock], [/release/i, Rocket], [/operate/i, Activity],
  [/fintech|bank/i, Landmark], [/health/i, HeartPulse], [/retail|commerce/i, ShoppingCart], [/manufactur/i, Factory], [/logistic/i, Truck],
];

function Card({ href, tag, title, text }: { href: string; tag?: string; title: string; text: string }) {
  const Icon = ICONS.find(([word]) => word.test(title))?.[1] ?? Layers;
  return (
    <Link href={href} className="xcard">
      <span className="ico"><Icon size={22} strokeWidth={1.75} aria-hidden /></span>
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
