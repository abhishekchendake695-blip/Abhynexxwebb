"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { FAQ } from "@/lib/content";

/** Accessible accordion built on native <details>/<summary> — works without JS. */
export function Faq({ items = FAQ, single = true }: { items?: typeof FAQ; single?: boolean }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="border-t border-line">
      {items.map((item, i) => {
        const isOpen = single ? open === i : true;
        return (
          <details
            key={item.q}
            open={isOpen}
            onToggle={(e) => {
              if (!single) return;
              const el = e.currentTarget;
              if (el.open) setOpen(i);
              else if (open === i) setOpen(null);
            }}
            className="group border-b border-line"
          >
            <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 transition-colors hover:text-blue-soft [&::-webkit-details-marker]:hidden">
              <span className="flex gap-4">
                <span className="legend mt-1.5 shrink-0">{String(i + 1).padStart(2, "0")}</span>
                <span className="font-display text-[1rem] font-semibold leading-snug text-ink sm:text-[1.08rem]">
                  {item.q}
                </span>
              </span>
              <ChevronDown
                size={17}
                className="mt-1 shrink-0 text-dim transition-transform duration-300 group-open:rotate-180 group-open:text-blue-soft"
              />
            </summary>
            <p className="max-w-3xl pb-6 pl-0 text-[0.92rem] leading-relaxed text-mute sm:pl-11">
              {item.a}
            </p>
          </details>
        );
      })}
    </div>
  );
}
