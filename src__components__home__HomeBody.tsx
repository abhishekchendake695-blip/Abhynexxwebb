import Link from "next/link";
import { Section } from "@/components/site/Section";
import { Reveal } from "@/components/site/Reveal";
import { Faq } from "@/components/site/Faq";
import { ContactBand } from "@/components/site/ContactBand";
import {
  ADVANTAGES,
  INDUSTRIES,
  METHODOLOGY,
  PRODUCTS,
  SERVICES,
  TECH_STACK,
  VERIFICATION_PROTOCOL,
} from "@/lib/content";
import * as Icons from "lucide-react";
import { ArrowUpRight, Check, Quote } from "lucide-react";

/* No database: add approved case studies and testimonials to these lists. */
type Row = Record<string, any>;
async function loadStudies(): Promise<Row[]> {
  return [];
}
async function loadQuotes(): Promise<Row[]> {
  return [];
}

function ServiceIcon({ name, size = 20 }: { name: string; size?: number }) {
  const Cmp = (Icons as unknown as Record<string, Icons.LucideIcon>)[name] ?? Icons.Cpu;
  return <Cmp size={size} strokeWidth={1.6} aria-hidden />;
}

export async function HomeBody() {
  let studies: Awaited<ReturnType<typeof loadStudies>> = [];
  let verifiedQuotes: Awaited<ReturnType<typeof loadQuotes>> = [];
  try {
    [studies, verifiedQuotes] = await Promise.all([loadStudies(), loadQuotes()]);
  } catch (error) {
    console.error("[home] content tables unavailable, rendering empty states", error);
  }

  return (
    <>
      {/* 01 — company introduction */}
      <Section
        index="01"
        label="Who we are"
        title={
          <>
            A technology company built as one{" "}
            <span className="text-blue-soft">system</span>, not a portfolio of disconnected teams.
          </>
        }
        lede="Architecture, engineering, applied AI, security and design operate on a shared data spine and a shared design system. That is why a website, an ERP, an AI workspace and an automation engine from ABHYNEXX TECH feel like products of the same company — because they are built by the same rules."
      >
        <div className="grid gap-px border border-line bg-line md:grid-cols-3">
          {[
            { k: "01", h: "Architect-led", b: "A principal architect owns the data model, the boundaries and the release bar on every engagement." },
            { k: "02", h: "Evidence-based", b: "Metrics, testimonials and outcomes are published only after client verification. Everything else is labelled pending." },
            { k: "03", h: "Production-grade", b: "Tests, audit trails, rate limits and rollback plans ship with the first release, not a later phase." },
          ].map((c) => (
            <Reveal key={c.k} className="bg-panel p-7">
              <span className="legend legend-live">{c.k}</span>
              <h3 className="font-display mt-4 text-lg font-semibold text-ink">{c.h}</h3>
              <p className="mt-3 text-sm leading-relaxed text-mute">{c.b}</p>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10">
          <div className="flex flex-wrap gap-3">
            <Link href="/about" className="key">About ABHYNEXX <ArrowUpRight size={13} /></Link>
            <Link href="/about/vision" className="key">Vision</Link>
            <Link href="/about/mission" className="key">Mission</Link>
            <Link href="/about/leadership" className="key">Leadership</Link>
          </div>
        </Reveal>
      </Section>

      {/* 02 — services */}
      <Section
        index="02"
        label="Services"
        title="Engineering capability across the whole stack."
        lede="Twenty-eight service lines, each with a defined delivery workflow, a documented technology stack and a quote request attached."
        wide
      >
        <div className="grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {SERVICES.map((s, i) => (
            <Reveal key={s.slug} delay={(i % 8) * 0.03} className="group relative bg-panel">
              <Link href={`/services/${s.slug}`} className="block p-6 transition-colors hover:bg-elev">
                <div className="flex items-start justify-between">
                  <span className="text-blue-soft transition-transform group-hover:-translate-y-0.5">
                    <ServiceIcon name={s.icon} />
                  </span>
                  <span className="legend">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <h3 className="font-display mt-6 text-[0.98rem] font-semibold leading-snug text-ink">
                  {s.name}
                </h3>
                <p className="mt-2 text-[0.82rem] leading-relaxed text-mute">{s.tagline}</p>
                <span className="legend mt-5 inline-flex items-center gap-1 text-blue-soft opacity-0 transition-opacity group-hover:opacity-100">
                  Open <ArrowUpRight size={12} />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-8">
          <Link href="/services" className="key">All services <ArrowUpRight size={13} /></Link>
        </Reveal>
      </Section>

      {/* 03 — featured products */}
      <Section
        index="03"
        label="Products"
        title="Nine products. One platform."
        lede="Each product sells separately and shares identity, data and billing with the rest of the suite."
        wide
      >
        <div className="grid gap-px border border-line bg-line md:grid-cols-2 xl:grid-cols-3">
          {PRODUCTS.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 6) * 0.04} className="bg-panel p-7">
              <div className="flex items-center justify-between gap-3">
                <span className="legend">{p.category}</span>
                <span
                  className={`border px-2 py-0.5 font-mono text-[0.58rem] uppercase tracking-[0.16em] ${
                    p.status === "Live"
                      ? "border-good/40 text-good"
                      : "border-amber/40 text-amber"
                  }`}
                >
                  {p.status}
                </span>
              </div>
              <h3 className="font-display mt-5 text-xl font-semibold text-ink">{p.name}</h3>
              <p className="mt-3 text-sm leading-relaxed text-mute">{p.summary}</p>
              <ul className="mt-5 space-y-2">
                {p.features.slice(0, 3).map((f) => (
                  <li key={f} className="flex items-start gap-2 text-[0.82rem] text-dim">
                    <Check size={13} className="mt-0.5 shrink-0 text-blue-soft" /> {f}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-8">
          <Link href="/products" className="key">Product catalogue <ArrowUpRight size={13} /></Link>
        </Reveal>
      </Section>

      {/* 04 — AI ecosystem */}
      <Section index="04" label="AI ecosystem" wide>
        <Reveal className="relative overflow-hidden border border-line bg-panel">
          <div className="grid lg:grid-cols-[1.1fr_1fr]">
            <div className="p-7 sm:p-10">
              <span className="legend legend-live">ABHYNEXX AI</span>
              <h2 className="h-display mt-5 text-[1.9rem] leading-[1.05] text-ink sm:text-[2.5rem]">
                Intelligence that is grounded, metered and accountable.
              </h2>
              <p className="mt-5 max-w-xl text-[0.95rem] leading-relaxed text-mute">
                A conversational workspace with model switching, file understanding and memory —
                sitting on a retrieval layer over your own governed data. Below it, twelve
                specialist agents plan, call tools and hand work to each other under approval
                checkpoints, with every execution traced.
              </p>
              <dl className="mt-8 grid grid-cols-2 gap-px border border-line bg-line sm:grid-cols-4">
                {[
                  ["RAG", "Retrieval"],
                  ["12", "Agents"],
                  ["8", "Model routes"],
                  ["100%", "Traced runs"],
                ].map(([n, l]) => (
                  <div key={l} className="bg-panel px-4 py-3">
                    <dt className="font-display text-lg font-bold text-ink">{n}</dt>
                    <dd className="legend mt-1">{l}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/ai-solutions" className="key key-primary">AI solutions <ArrowUpRight size={13} /></Link>
                <Link href="/products" className="key">Agent ecosystem</Link>
              </div>
            </div>
            <div className="relative min-h-[280px] border-t border-line lg:border-l lg:border-t-0">
              <img
                src="images/ai.jpg"
                alt="Abstract lattice of illuminated filaments representing the ABHYNEXX AI neural system"
                className="absolute inset-0 h-full w-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-panel/90 via-transparent to-transparent" />
            </div>
          </div>
        </Reveal>
      </Section>

      {/* 05 — enterprise solutions */}
      <Section
        index="05"
        label="Enterprise"
        title="Enterprise systems with controls your auditors recognise."
        lede="RBAC, tenant isolation, approval chains, audit trails and integration adapters — delivered as modules you adopt in sequence."
      >
        <div className="grid gap-px border border-line bg-line md:grid-cols-2 xl:grid-cols-4">
          {[
            { h: "Identity & access", b: "SSO, session policy, role and permission management, least-privilege defaults." },
            { h: "Multi-tenant isolation", b: "Organisation scope enforced in the query layer, not by UI convention." },
            { h: "Approvals & audit", b: "Delegated approvals with escalation, plus an immutable activity trail." },
            { h: "Integration fabric", b: "Versioned REST APIs, signed webhooks and adapters for finance and HR systems." },
          ].map((c) => (
            <Reveal key={c.h} className="bg-panel p-6">
              <h3 className="font-display text-[0.98rem] font-semibold text-ink">{c.h}</h3>
              <p className="mt-3 text-sm leading-relaxed text-mute">{c.b}</p>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-8">
          <Link href="/enterprise-solutions" className="key">Enterprise solutions <ArrowUpRight size={13} /></Link>
        </Reveal>
      </Section>

      {/* 06 — portfolio */}
      <Section index="06" label="Selected work" title="Portfolio" wide>
        <div className="grid gap-px border border-line bg-line md:grid-cols-3">
          {[
            { t: "Operations platform", i: "Logistics", img: "images/industry.jpg", d: "Dispatch, proof-of-delivery and client visibility portal on one data spine." },
            { t: "Engineering studio", i: "Software delivery", img: "images/studio.jpg", d: "Architect-led squads shipping versioned APIs with contract tests and CI gates." },
            { t: "Control surface", i: "Enterprise", img: "images/panel.jpg", d: "Role-scoped console for finance, inventory, billing and people operations." },
          ].map((c) => (
            <Reveal key={c.t} className="group relative overflow-hidden bg-panel">
              <div className="relative h-56 overflow-hidden">
                <img
                  src={c.img}
                  alt={`${c.i}: ${c.t}`}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-panel via-panel/30 to-transparent" />
              </div>
              <div className="p-6">
                <span className="legend">{c.i}</span>
                <h3 className="font-display mt-3 text-lg font-semibold text-ink">{c.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-mute">{c.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-8 flex flex-wrap gap-3">
          <Link href="/portfolio" className="key">Full portfolio <ArrowUpRight size={13} /></Link>
          <Link href="/case-studies" className="key">Case studies</Link>
        </Reveal>
      </Section>

      {/* 07 — technology stack */}
      <Section index="07" label="Technology stack" title="The stack we hold ourselves to." wide>
        <div className="grid gap-px border border-line bg-line md:grid-cols-2 xl:grid-cols-5">
          {TECH_STACK.map((g) => (
            <Reveal key={g.group} className="bg-panel p-6">
              <h3 className="legend legend-live">{g.group}</h3>
              <ul className="mt-4 space-y-2">
                {g.items.map((i) => (
                  <li key={i} className="flex items-center gap-2 text-[0.84rem] text-mute">
                    <span className="h-1 w-1 shrink-0 bg-blue" />
                    {i}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* 08 — methodology */}
      <Section
        index="08"
        label="Methodology"
        title="How the work runs."
        lede="Eight stages, one cadence: a working increment every two weeks and a written status you can read in ninety seconds."
      >
        <ol className="grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {METHODOLOGY.map((m) => (
            <Reveal key={m.step} className="bg-panel p-6">
              <span className="legend legend-live">{m.step}</span>
              <h3 className="font-display mt-3 text-[1rem] font-semibold text-ink">{m.name}</h3>
              <p className="mt-2 text-[0.84rem] leading-relaxed text-mute">{m.detail}</p>
            </Reveal>
          ))}
        </ol>
      </Section>

      {/* 09 — industries */}
      <Section index="09" label="Industries" title="Where the systems run." wide>
        <div className="grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {INDUSTRIES.map((ind) => (
            <Reveal key={ind.slug} className="bg-panel p-5">
              <h3 className="font-display text-[0.92rem] font-semibold text-ink">{ind.name}</h3>
              <p className="mt-2 text-[0.8rem] leading-relaxed text-mute">{ind.note}</p>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-8">
          <Link href="/industries" className="key">Industry practice <ArrowUpRight size={13} /></Link>
        </Reveal>
      </Section>

      {/* 10 — advantages */}
      <Section index="10" label="Why ABHYNEXX" title="Six commitments we sign up to." wide>
        <div className="grid gap-px border border-line bg-line md:grid-cols-2 xl:grid-cols-3">
          {ADVANTAGES.map((a) => (
            <Reveal key={a.title} className="bg-panel p-7">
              <h3 className="font-display text-[1.05rem] font-semibold text-ink">{a.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-mute">{a.body}</p>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* 11 — case studies */}
      <Section
        index="11"
        label="Case studies"
        title="Engagements, documented."
        lede="Published with client approval. Outcome metrics appear only where the client has verified them."
        wide
      >
        {studies.length === 0 ? (
          <div className="border border-dashed border-line-strong p-10 text-center">
            <p className="legend">No case studies published yet</p>
            <p className="mx-auto mt-3 max-w-md text-sm text-mute">
              Engagements are documented after client review and written approval.
            </p>
          </div>
        ) : (
          <div className="grid gap-px border border-line bg-line md:grid-cols-3">
            {studies.map((s) => (
              <Reveal key={s.id} className="flex flex-col bg-panel p-7">
                <div className="flex items-center justify-between">
                  <span className="legend">{s.industry}</span>
                  <span
                    className={`border px-2 py-0.5 font-mono text-[0.58rem] uppercase tracking-[0.16em] ${
                      s.verified ? "border-good/40 text-good" : "border-amber/40 text-amber"
                    }`}
                  >
                    {s.verified ? "Verified" : "Metrics pending"}
                  </span>
                </div>
                <h3 className="font-display mt-4 text-lg font-semibold text-ink">{s.client}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-mute">{s.summary}</p>
                <Link
                  href={`/case-studies#${s.slug}`}
                  className="legend mt-5 inline-flex items-center gap-1 text-blue-soft"
                >
                  Read the engagement <ArrowUpRight size={12} />
                </Link>
              </Reveal>
            ))}
          </div>
        )}
      </Section>

      {/* 12 — verified client feedback */}
      <Section
        index="12"
        label="Client feedback"
        title="Published only when verified."
        lede="We do not publish testimonials we cannot attribute to a real, confirmed engagement."
      >
        <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
          <div>
            {verifiedQuotes.length === 0 ? (
              <div className="border border-dashed border-line-strong p-8">
                <div className="flex items-center gap-3">
                  <Quote size={16} className="text-amber" />
                  <span className="legend text-amber">Awaiting first verified submission</span>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-mute">
                  Feedback appears here only after the client confirms the engagement and approves
                  the wording. Until then this panel stays empty by design — the verification
                  protocol is shown alongside it.
                </p>
              </div>
            ) : (
              <div className="grid gap-px border border-line bg-line sm:grid-cols-2">
                {verifiedQuotes.map((q) => (
                  <figure key={q.id} className="bg-panel p-6">
                    <Quote size={16} className="text-blue-soft" />
                    <blockquote className="mt-4 text-sm leading-relaxed text-ink">{q.quote}</blockquote>
                    <figcaption className="legend mt-4">
                      {q.clientName} · {q.clientRole}
                      {q.company ? ` · ${q.company}` : ""}
                    </figcaption>
                  </figure>
                ))}
              </div>
            )}
          </div>

          <div className="border border-line bg-panel p-7">
            <h3 className="legend legend-live">Verification protocol</h3>
            <ol className="mt-4 space-y-3">
              {VERIFICATION_PROTOCOL.map((v, i) => (
                <li key={v} className="flex gap-3 text-sm leading-relaxed text-mute">
                  <span className="font-mono text-[0.7rem] text-blue-soft">{String(i + 1).padStart(2, "0")}</span>
                  {v}
                </li>
              ))}
            </ol>
            <p className="mt-6 border-t border-line pt-4 text-[0.78rem] leading-relaxed text-dim">
              Verified client feedback can be submitted through the contact page and is reviewed
              before publication.
            </p>
          </div>
        </div>
      </Section>

      {/* 13 — FAQ */}
      <Section index="13" label="FAQ" title="Questions we get before signing." wide>
        <div className="max-w-4xl">
          <Faq />
        </div>
      </Section>

      {/* 14 — contact CTA */}
      <ContactBand />
    </>
  );
}
