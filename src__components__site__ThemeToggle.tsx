"use client";

import { useEffect, useState } from "react";
import { Moon, Sun, MoonStar } from "lucide-react";

const MODES = ["light", "dark", "amoled"] as const;
type Mode = (typeof MODES)[number];

const LABEL: Record<Mode, string> = { light: "Light", dark: "Dark", amoled: "AMOLED" };
const ICON = { light: Sun, dark: Moon, amoled: MoonStar };

/* All toggles on the page stay in sync by watching <html data-theme>. */
function useTheme() {
  const [mode, setMode] = useState<Mode>("amoled");

  useEffect(() => {
    const root = document.documentElement;
    const read = () => setMode((root.getAttribute("data-theme") as Mode) || "amoled");
    read();
    const observer = new MutationObserver(read);
    observer.observe(root, { attributes: true, attributeFilter: ["data-theme"] });
    return () => observer.disconnect();
  }, []);

  function apply(next: Mode) {
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("anx-theme", next);
    } catch {
      /* storage unavailable: theme lasts for this visit */
    }
  }

  return { mode, apply };
}

export function ThemeToggle({ compact = false }: { compact?: boolean }) {
  const { mode, apply } = useTheme();
  const Icon = ICON[mode];

  return (
    <button
      type="button"
      onClick={() => apply(MODES[(MODES.indexOf(mode) + 1) % MODES.length])}
      aria-label={`Switch theme, current: ${LABEL[mode]}`}
      title={`Theme: ${LABEL[mode]}`}
      className="flex h-10 min-w-10 items-center justify-center gap-2 rounded-lg border border-line px-2.5 text-mute transition-colors hover:border-blue hover:text-blue-soft"
    >
      <Icon size={16} strokeWidth={1.75} />
      {!compact && <span className="hidden text-xs sm:inline">{LABEL[mode]}</span>}
    </button>
  );
}

export function ThemePicker() {
  const { mode, apply } = useTheme();

  return (
    <div role="group" aria-label="Theme" className="grid grid-cols-3 gap-1 rounded-xl border border-line p-1">
      {MODES.map((m) => {
        const Icon = ICON[m];
        return (
          <button
            key={m}
            type="button"
            onClick={() => apply(m)}
            aria-pressed={mode === m}
            className={`flex h-11 items-center justify-center gap-2 rounded-lg text-sm ${mode === m ? "bg-blue text-white" : "text-mute hover:text-ink"}`}
          >
            <Icon size={16} strokeWidth={1.75} />
            {LABEL[m]}
          </button>
        );
      })}
    </div>
  );
}
