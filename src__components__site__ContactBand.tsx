import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import { Reveal } from "./Reveal";

export function ContactBand({
  title = "Tell us what you need to build.",
  body = "Send the scope, the constraint and the deadline. You get an acknowledgement immediately and a scoped response with an approach and an estimate within two business days.",
}: {
  title?: string;
  body?: string;
}) {
  return (
    <section className="relative isolate overflow-hidden border-t border-line">
      <img
        src="images/panel.jpg"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 -z-20 h-full w-full object-cover opacity-35"
        loading="lazy"
      />
      <div
        className="absolute inset-0 -z-10"
        style={{
          background:
            "linear-gradient(95deg, var(--c-void) 20%, color-mix(in srgb, var(--c-void) 82%, transparent) 60%, color-mix(in srgb, var(--c-void) 55%, transparent) 100%)",
        }}
      />
      <div className="mx-auto max-w-[1560px] px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:items-end">
          <div>
            <span className="legend legend-live">Next step</span>
            <Reveal>
              <h2 className="h-display mt-5 max-w-[18ch] text-[2.1rem] leading-[1.02] text-ink sm:text-[3rem]">
                {title}
              </h2>
            </Reveal>
            <Reveal delay={0.08}>
              <p className="mt-5 max-w-xl text-[0.97rem] leading-relaxed text-mute">{body}</p>
            </Reveal>
            <Reveal delay={0.14}>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/contact" className="key key-primary">
                  Start an enquiry <ArrowRight size={14} />
                </Link>
                <Link href="/faq" className="key">
                  <BookOpen size={13} /> Read the FAQ
                </Link>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.18}>
            <dl className="grid grid-cols-2 gap-px border border-line bg-line">
              {[
                ["Response", "≤ 2 business days"],
                ["Discovery", "1–2 week sprint"],
                ["Engagement", "Fixed price or squad"],
                ["Handover", "Source code + handover notes"],
              ].map(([k, v]) => (
                <div key={k} className="bg-panel px-5 py-4">
                  <dt className="legend">{k}</dt>
                  <dd className="mt-2 font-mono text-[0.82rem] text-ink">{v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
