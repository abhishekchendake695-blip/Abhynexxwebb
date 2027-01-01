import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/site/PageHeader";
import { Section } from "@/components/site/Section";
import { Reveal } from "@/components/site/Reveal";
import { ContactBand } from "@/components/site/ContactBand";
import { seo } from "@/lib/seo";
import { PRODUCTS, PLANS } from "@/lib/content";
import { ArrowUpRight, Check } from "lucide-react";

export const metadata: Metadata = seo({
  title: "Products",
  description:
    "The ABHYNEXX TECH SaaS product ecosystem: AI workspace, agent orchestrator, visual automation studio, ERP, CRM, project management, education, inventory and billing products on one platform.",
  path: "/products",
  keywords: ["SaaS products", "AI workspace", "ERP software", "CRM software", "workflow automation"],
});

export default function ProductsPage() {
  return (
    <>
      <PageHeader
        index="/ 04"
        label="Products"
        title="Nine products that behave like one platform."
        lede="Identity, billing, data and design are shared. You can adopt a single product or run the whole suite — the experience, the permissions and the reporting stay consistent."
        crumbs={[{ label: "Products" }]}
        aside={
          <div className="border border-line bg-panel p-5">
            <span className="legend legend-live">Platform facts</span>
            <ul className="mt-3 space-y-2 font-mono text-[0.78rem] text-mute">
              <li>9 SaaS products</li>
              <li>5 plans: Free → Enterprise</li>
              <li>Tenant isolation per organisation</li>
              <li>Feature entitlements per plan</li>
            </ul>
          </div>
        }
      />

      <Section index="01" label="Catalogue" title="Product catalogue." wide>
        <div className="grid gap-px border border-line bg-line md:grid-cols-2 xl:grid-cols-3">
          {PRODUCTS.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 6) * 0.04} className="flex flex-col bg-panel p-7">
              <div className="flex items-center justify-between gap-3">
                <span className="legend legend-live">{String(i + 1).padStart(2, "0")}</span>
                <span
                  className={`border px-2 py-0.5 font-mono text-[0.58rem] uppercase tracking-[0.16em] ${
                    p.status === "Live" ? "border-good/40 text-good" : "border-amber/40 text-amber"
                  }`}
                >
                  {p.status}
                </span>
              </div>
              <h2 className="font-display mt-5 text-xl font-semibold text-ink">{p.name}</h2>
              <p className="legend mt-1.5">{p.category}</p>
              <p className="mt-4 flex-1 text-sm leading-relaxed text-mute">{p.summary}</p>
              <ul className="mt-5 space-y-2 border-t border-line pt-4">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-[0.82rem] text-dim">
                    <Check size={13} className="mt-0.5 shrink-0 text-blue-soft" /> {f}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section
        index="02"
        label="Access"
        title="Try the console."
        lede="The console demonstrates the platform with seeded demonstration data: CRM pipeline, ERP modules, project delivery, AI workspace, agents, workflows, analytics and the administration control centre."
      >
        <div className="grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {[
            { h: "Staff console", b: "CRM, projects, ERP, AI, agents, workflows, support, talent and administration.", href: "/contact" },
            { h: "Customer portal", b: "Projects, milestones, invoices, documents and support tickets — tenant scoped.", href: "/contact" },
            { h: "Partner portal", b: "Referrals, commission records and shared pipeline visibility.", href: "/contact" },
            { h: "Developer platform", b: "API keys, usage dashboard, webhooks and a live playground.", href: "/faq" },
          ].map((c) => (
            <Reveal key={c.h}>
              <Link href={c.href} className="group block h-full bg-panel p-6 transition-colors hover:bg-elev">
                <h3 className="font-display text-[1rem] font-semibold text-ink">{c.h}</h3>
                <p className="mt-3 text-sm leading-relaxed text-mute">{c.b}</p>
                <span className="legend mt-5 inline-flex items-center gap-1 text-blue-soft">
                  Open <ArrowUpRight size={12} className="transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section index="03" label="Plans" title="Subscription plans." wide>
        <div className="grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {PLANS.map((p) => (
            <Reveal key={p.slug} className={`bg-panel p-6 ${p.highlight ? "ring-1 ring-inset ring-blue/50" : ""}`}>
              <div className="flex items-center justify-between">
                <h3 className="font-display text-lg font-semibold text-ink">{p.name}</h3>
                {p.highlight && <span className="legend legend-live">Popular</span>}
              </div>
              <p className="font-display mt-4 text-2xl font-bold text-ink">{p.price}</p>
              <p className="legend mt-1">{p.period}</p>
              <p className="mt-3 text-[0.8rem] leading-relaxed text-mute">{p.note}</p>
              <ul className="mt-4 space-y-2 border-t border-line pt-4">
                {p.features.slice(0, 4).map((f) => (
                  <li key={f} className="flex items-start gap-2 text-[0.78rem] text-dim">
                    <Check size={12} className="mt-0.5 shrink-0 text-blue-soft" /> {f}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-8">
          <Link href="/pricing" className="key">Full pricing detail <ArrowUpRight size={13} /></Link>
        </Reveal>
      </Section>

      <ContactBand
        title="Deploy the suite inside your organisation."
        body="Enterprise deployments support private environments, SSO, custom DPA and negotiated AI credit pools."
      />
    </>
  );
}
