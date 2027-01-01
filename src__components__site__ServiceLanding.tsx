import Link from "next/link";
import type { Service } from "@/lib/content";
import { SERVICES, FAQ } from "@/lib/content";
import { PageHeader } from "./PageHeader";
import { Section } from "./Section";
import { Reveal } from "./Reveal";
import { Faq } from "./Faq";
import { EnquiryForm } from "./EnquiryForm";
import { ContactBand } from "./ContactBand";
import * as Icons from "lucide-react";
import { ArrowUpRight, Check, Layers, Workflow, Boxes } from "lucide-react";

/** Dedicated landing page for a single service: features, benefits, stack,
 *  workflow, FAQs, project enquiry and related services. */
export function ServiceLanding({ service }: { service: Service }) {
  const Icon = (Icons as unknown as Record<string, Icons.LucideIcon>)[service.icon] ?? Icons.Cpu;
  const related = SERVICES.filter((s) => s.slug !== service.slug).slice(0, 4);
  const faqs = [...(service.faqs ?? []), ...FAQ.slice(0, 4)];

  return (
    <>
      <PageHeader
        index="/ SERVICES"
        label={service.flagship ? "Flagship capability" : "Service line"}
        title={
          <span className="flex items-start gap-4">
            <Icon size={34} strokeWidth={1.4} className="mt-2 shrink-0 text-blue-soft" aria-hidden />
            <span>{service.name}</span>
          </span>
        }
        lede={service.summary}
        crumbs={[{ label: "Services", href: "/services" }, { label: service.name }]}
        aside={
          <div className="w-full max-w-sm border border-line bg-panel p-5">
            <span className="legend legend-live">Engagement</span>
            <p className="mt-3 font-display text-[1.35rem] font-semibold leading-tight text-ink">
              {service.tagline}
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              <a href="#enquiry" className="key key-primary">Request a quote</a>
              <Link href="/pricing" className="key">Pricing</Link>
            </div>
          </div>
        }
      />

      <Section index="01" label="What you get" title="Features" wide>
        <div className="grid gap-px border border-line bg-line sm:grid-cols-2 xl:grid-cols-3">
          {service.features.map((f, i) => (
            <Reveal key={f} delay={(i % 6) * 0.03} className="bg-panel p-6">
              <div className="flex items-start gap-3">
                <span className="legend legend-live mt-1">{String(i + 1).padStart(2, "0")}</span>
                <p className="text-[0.92rem] leading-relaxed text-ink">{f}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section
        index="02"
        label="Business impact"
        title="Why it matters to the business."
        lede="Each service is judged on the operational difference it makes, not on the technology it uses."
      >
        <div className="grid gap-px border border-line bg-line md:grid-cols-2">
          {service.benefits.map((b) => (
            <Reveal key={b} className="flex items-start gap-4 bg-panel p-6">
              <Check size={16} className="mt-1 shrink-0 text-good" aria-hidden />
              <p className="text-[0.94rem] leading-relaxed text-ink">{b}</p>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section index="03" label="Technology" title="Stack & workflow" wide>
        <div className="grid gap-px border border-line bg-line lg:grid-cols-2">
          <div className="bg-panel p-7">
            <div className="flex items-center gap-2">
              <Boxes size={15} className="text-blue-soft" aria-hidden />
              <h3 className="legend legend-live">Technology stack</h3>
            </div>
            <ul className="mt-5 flex flex-wrap gap-2">
              {service.stack.map((t) => (
                <li
                  key={t}
                  className="border border-line px-3 py-1.5 font-mono text-[0.72rem] tracking-wide text-mute"
                >
                  {t}
                </li>
              ))}
            </ul>
            <p className="mt-6 border-t border-line pt-4 text-[0.82rem] leading-relaxed text-dim">
              Stack choices are confirmed during discovery against your existing systems, security
              policy and the team who will maintain it.
            </p>
          </div>

          <div className="bg-panel p-7">
            <div className="flex items-center gap-2">
              <Workflow size={15} className="text-blue-soft" aria-hidden />
              <h3 className="legend legend-live">Development workflow</h3>
            </div>
            <ol className="mt-5 space-y-4">
              {service.workflow.map((step, i) => (
                <li key={step} className="flex gap-4">
                  <span className="font-mono text-[0.7rem] text-blue-soft">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-[0.92rem] leading-relaxed text-ink">{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Section>

      <Section index="04" label="Deliverables" title="What lands in your repository.">
        <div className="grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {[
            { h: "Source code", b: "In your organisation's repositories with full history." },
            { h: "Data model", b: "Schema, migrations, constraints and seed strategy." },
            { h: "API contract", b: "Versioned OpenAPI spec with generated clients." },
            { h: "Runbooks", b: "Deployment, monitoring, backup and incident procedures." },
          ].map((d) => (
            <Reveal key={d.h} className="bg-panel p-6">
              <Layers size={16} className="text-blue-soft" aria-hidden />
              <h3 className="font-display mt-4 text-[0.98rem] font-semibold text-ink">{d.h}</h3>
              <p className="mt-2 text-sm leading-relaxed text-mute">{d.b}</p>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section index="05" label="FAQ" title="Before you request a quote." wide>
        <div className="max-w-4xl">
          <Faq items={faqs} />
        </div>
      </Section>

      <section id="enquiry" className="border-t border-line px-5 py-16 sm:px-8 lg:px-12">
        <div className="mx-auto grid max-w-[1360px] gap-10 lg:grid-cols-[1fr_1.15fr]">
          <div>
            <span className="legend legend-live">06 / Enquiry</span>
            <h2 className="h-display mt-4 text-[1.9rem] leading-[1.05] text-ink sm:text-[2.4rem]">
              Request a quote for {service.name.toLowerCase()}.
            </h2>
            <p className="mt-5 max-w-md text-[0.95rem] leading-relaxed text-mute">
              Tell us the current system, the outcome you need and the timeline. We respond with an
              approach, a team shape and an estimate within two business days.
            </p>
            <ul className="mt-7 space-y-3">
              {[
                "Scoped response in ≤ 2 business days",
                "Discovery sprint priced separately from the build",
                "NDA and DPA available before detail is shared",
              ].map((i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-mute">
                  <Check size={14} className="mt-0.5 shrink-0 text-good" /> {i}
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <Link href="/contact" className="legend inline-flex items-center gap-1.5 text-blue-soft">
                Prefer to talk first? Contact us <ArrowUpRight size={12} />
              </Link>
            </div>
          </div>
          <EnquiryForm service={service.name} source={`service:${service.slug}`} />
        </div>
      </section>

      <Section index="07" label="Related" title="Adjacent capabilities." wide>
        <div className="grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {related.map((r) => (
            <Link key={r.slug} href={`/services/${r.slug}`} className="group bg-panel p-6 transition-colors hover:bg-elev">
              <span className="legend">{r.flagship ? "Flagship" : "Service"}</span>
              <h3 className="font-display mt-4 text-[1rem] font-semibold text-ink">{r.name}</h3>
              <p className="mt-2 text-[0.84rem] leading-relaxed text-mute">{r.tagline}</p>
              <span className="legend mt-4 inline-flex items-center gap-1 text-blue-soft">
                Open <ArrowUpRight size={12} className="transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>
          ))}
        </div>
      </Section>

      <ContactBand
        title={`Build ${service.name.toLowerCase()} with an architect-led team.`}
        body="Every engagement starts with a discovery sprint that produces a data model, an architecture and a fixed-price build plan."
      />
    </>
  );
}
