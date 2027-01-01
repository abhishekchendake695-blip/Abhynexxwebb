import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

/** Asymmetric section frame: a left legend gutter (index + label) and a wide
 *  content column. This hanging-label grid is the layout signature of the site. */
export function Section({
  id,
  index,
  label,
  title,
  lede,
  children,
  className = "",
  wide = false,
}: {
  id?: string;
  index: string;
  label: string;
  title?: ReactNode;
  lede?: ReactNode;
  children?: ReactNode;
  className?: string;
  wide?: boolean;
}) {
  return (
    <section
      id={id}
      className={`border-t border-line px-5 py-16 sm:px-8 md:py-24 lg:px-12 ${className}`}
    >
      <div className={`mx-auto ${wide ? "max-w-[1560px]" : "max-w-[1360px]"}`}>
        <div className="grid gap-8 lg:grid-cols-[220px_1fr] lg:gap-12">
          <div className="lg:pt-2">
            <Reveal>
              <div className="flex items-center gap-3 lg:block">
                <span className="legend legend-live">{index}</span>
                <span className="legend lg:mt-2 lg:block">{label}</span>
              </div>
              <div className="mt-4 hidden h-px w-10 bg-line-strong lg:block" />
            </Reveal>
          </div>

          <div>
            {(title || lede) && (
              <div className="mb-10 max-w-4xl md:mb-14">
                {title && (
                  <Reveal>
                    <h2 className="h-display text-[2rem] leading-[1.03] text-ink sm:text-[2.6rem] md:text-[3.1rem]">
                      {title}
                    </h2>
                  </Reveal>
                )}
                {lede && (
                  <Reveal delay={0.08}>
                    <p className="mt-5 max-w-2xl text-[0.98rem] leading-relaxed text-mute sm:text-[1.05rem]">
                      {lede}
                    </p>
                  </Reveal>
                )}
              </div>
            )}
            {children}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Legend({ index, label }: { index: string; label: string }) {
  return (
    <div className="flex items-center gap-3">
      <span className="legend legend-live">{index}</span>
      <span className="legend">{label}</span>
    </div>
  );
}
