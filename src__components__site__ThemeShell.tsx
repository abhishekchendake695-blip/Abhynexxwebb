"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Menu, X, ChevronRight, Wrench, Package, Sparkles, Briefcase,
  Tag, Building2, Newspaper, Mail, Users,
} from "lucide-react";
import { LogoLockup } from "./Mark";
import { ThemeToggle, ThemePicker } from "./ThemeToggle";

const NAV = [
  { label: "Services", href: "/services" },
  { label: "Products", href: "/products" },
  { label: "AI", href: "/ai-solutions" },
  { label: "Work", href: "/portfolio" },
  { label: "Pricing", href: "/pricing" },
  { label: "Company", href: "/about" },
  { label: "Blog", href: "/blog" },
];

const ICONS = [Wrench, Package, Sparkles, Briefcase, Tag, Building2, Newspaper];
const MENU = [
  ...NAV.map((item, i) => ({ ...item, icon: ICONS[i] })),
  { label: "Contact", href: "/contact", icon: Mail },
  { label: "Careers", href: "/careers", icon: Users },
];

export function SiteNav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
    <header className="sticky top-0 z-50 border-b border-line bg-void/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-[1560px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-12">
        <Link href="/" aria-label="ABHYNEXX TECH home" className="shrink-0">
          <LogoLockup />
        </Link>

        <nav className="hidden items-center gap-1 xl:flex" aria-label="Primary">
          {NAV.map((item) => {
            const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative px-3 py-2 font-mono text-[0.68rem] uppercase tracking-[0.16em] transition-colors ${
                  active ? "text-blue-soft" : "text-mute hover:text-ink"
                }`}
              >
                {item.label}
                {active && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute inset-x-3 -bottom-px h-px bg-blue"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-line text-ink xl:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <Menu size={18} />
          </button>
        </div>
      </div>

    </header>

      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            initial={{ opacity: 0, x: 32 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 32 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-void xl:hidden"
          >
            <div className="flex h-16 shrink-0 items-center justify-between border-b border-line px-5 sm:px-8">
              <LogoLockup />
              <button
                type="button"
                autoFocus
                aria-label="Close menu"
                onClick={() => setOpen(false)}
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-line text-ink"
              >
                <X size={18} />
              </button>
            </div>
            <nav className="grid gap-2 p-5 sm:grid-cols-2 sm:p-8" aria-label="Mobile">
              {MENU.map(({ label, href, icon: Icon }) => (
                <Link
                  key={href}
                  href={href}
                  onClick={() => setOpen(false)}
                  aria-current={pathname === href ? "page" : undefined}
                  className="flex items-center gap-4 rounded-xl border border-line p-3 text-ink aria-[current=page]:border-blue"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-elev text-blue-soft">
                    <Icon size={19} strokeWidth={1.75} />
                  </span>
                  <span className="flex-1 font-medium">{label}</span>
                  <ChevronRight size={16} className="text-dim" />
                </Link>
              ))}
            </nav>
            <div className="mt-auto space-y-3 px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:px-8">
              <ThemePicker />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export function SiteFooter() {
  const year = new Date().getFullYear();
  const columns: { head: string; links: { label: string; href: string }[] }[] = [
    {
      head: "Company",
      links: [
        { label: "About", href: "/about" },
        { label: "Vision", href: "/about/vision" },
        { label: "Mission", href: "/about/mission" },
        { label: "Leadership", href: "/about/leadership" },
        { label: "Careers", href: "/careers" },
        { label: "Internships", href: "/internships" },
        { label: "Partnerships", href: "/partnerships" },
      ],
    },
    {
      head: "Services",
      links: [
        { label: "Web Development", href: "/web-development" },
        { label: "App Development", href: "/app-development" },
        { label: "Software Development", href: "/software-development" },
        { label: "Enterprise Solutions", href: "/enterprise-solutions" },
        { label: "Cloud Solutions", href: "/cloud-solutions" },
        { label: "All services", href: "/services" },
      ],
    },
    {
      head: "Products",
      links: [
        { label: "ABHYNEXX AI", href: "/products" },
        { label: "Agent Orchestrator", href: "/products" },
        { label: "Automation Studio", href: "/products" },
        { label: "ANEX ERP", href: "/products" },
        { label: "ANEX CRM", href: "/products" },
        { label: "Pricing", href: "/pricing" },
      ],
    },
    {
      head: "Resources",
      links: [
        { label: "Documentation", href: "/faq" },
        { label: "Case studies", href: "/case-studies" },
        { label: "Industries", href: "/industries" },
        { label: "Blog", href: "/blog" },
        { label: "FAQ", href: "/faq" },
        { label: "Contact", href: "/contact" },
      ],
    },
    {
      head: "Legal",
      links: [
        { label: "Privacy Policy", href: "/privacy" },
        { label: "Terms & Conditions", href: "/terms" },
        { label: "Security", href: "/faq" },
      ],
    },
  ];

  return (
    <footer className="border-t border-line bg-panel">
      <div className="mx-auto max-w-[1560px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-10 py-14 lg:grid-cols-[1.4fr_3fr]">
          <div>
            <LogoLockup size={40} />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-mute">
              Innovating Business. Empowering the Future.
            </p>
            <p className="mt-6 max-w-xs text-[0.8rem] leading-relaxed text-dim">
              Enterprise software, AI products, intelligent automation and scalable SaaS —
              engineered for organisations worldwide.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-2">
              <span className="legend">Status</span>
              <span className="flex items-center gap-2 border border-line px-2.5 py-1.5 font-mono text-[0.62rem] uppercase tracking-[0.16em] text-good">
                <span className="h-1.5 w-1.5 rounded-full bg-good blink" /> All systems operational
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:grid-cols-5">
            {columns.map((col) => (
              <div key={col.head}>
                <h3 className="legend mb-4">{col.head}</h3>
                <ul className="space-y-2.5">
                  {col.links.map((l) => (
                    <li key={`${col.head}-${l.label}`}>
                      <Link
                        href={l.href}
                        className="text-[0.86rem] text-mute transition-colors hover:text-blue-soft"
                      >
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-line py-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[0.66rem] uppercase tracking-[0.16em] text-dim">
            © {year} ABHYNEXX TECH — All rights reserved
          </p>
          <p className="font-mono text-[0.66rem] uppercase tracking-[0.16em] text-dim">
            Innovating Business · Empowering the Future
          </p>
        </div>
      </div>
    </footer>
  );
}
