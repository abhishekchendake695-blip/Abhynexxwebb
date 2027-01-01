"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2, AlertTriangle, Loader2 } from "lucide-react";
import { SERVICES } from "@/lib/content";

type State =
  | { kind: "idle" }
  | { kind: "sending" }
  | { kind: "ok"; ref: string }
  | { kind: "error"; message: string; field?: string };

const BUDGETS = ["Under ₹2 lakh", "₹2–10 lakh", "₹10–50 lakh", "₹50 lakh+", "Retainer / not sure"];

/** Project enquiry form. Client validates, server re-validates with Zod,
 *  rate-limits per IP and writes an audit entry. */
export function EnquiryForm({
  service,
  source = "website",
  compact = false,
  heading = "Project enquiry",
}: {
  service?: string;
  source?: string;
  compact?: boolean;
  heading?: string;
}) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    phone: "",
    service: service ?? "",
    budget: "",
    message: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [state, setState] = useState<State>({ kind: "idle" });

  function set<K extends keyof typeof form>(key: K, value: string) {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: "" }));
  }

  function validate(): boolean {
    const e: Record<string, string> = {};
    if (form.name.trim().length < 2) e.name = "Enter your full name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) e.email = "Enter a valid email address.";
    if (form.message.trim().length < 20) e.message = "Describe the project in at least 20 characters.";
    if (form.phone && !/^[+\d][\d\s()-]{6,18}$/.test(form.phone.trim())) e.phone = "Enter a valid phone number.";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function submit(ev: React.FormEvent) {
    ev.preventDefault();
    if (!validate() || state.kind === "sending") return;
    const body = Object.entries({ ...form, source }).map(([k, v]) => `${k}: ${v}`).join("\n");
    window.location.href = `mailto:engagements@abhynexx.tech?subject=${encodeURIComponent("Project enquiry")}&body=${encodeURIComponent(body)}`;
    setState({ kind: "ok", ref: "" });
  }

  if (state.kind === "ok") {
    return (
      <div className="border border-good/40 bg-panel p-8">
        <CheckCircle2 size={22} className="text-good" />
        <h3 className="font-display mt-4 text-xl font-semibold text-ink">Check your email app</h3>
        <p className="mt-3 text-sm leading-relaxed text-mute">
          Press send there to deliver your enquiry. You can also write to engagements@abhynexx.tech.
        </p>
        <button type="button" className="key mt-6" onClick={() => { setState({ kind: "idle" }); setForm({ name: "", email: "", company: "", phone: "", service: service ?? "", budget: "", message: "" }); }}>
          Submit another
        </button>
      </div>
    );
  }

  const field =
    "w-full border border-line bg-void px-3.5 py-3 text-[0.9rem] text-ink placeholder:text-dim transition-colors focus:border-blue focus:outline-none";
  const label = "legend mb-2 block";

  return (
    <form onSubmit={submit} noValidate className="border border-line bg-panel p-6 sm:p-8">
      <div className="flex items-center justify-between gap-4">
        <h3 className="font-display text-lg font-semibold text-ink">{heading}</h3>
        <span className="legend">* required</span>
      </div>

      {state.kind === "error" && (
        <div className="mt-5 flex items-start gap-2 border border-bad/40 bg-bad/5 px-3.5 py-3 text-[0.84rem] text-bad">
          <AlertTriangle size={15} className="mt-0.5 shrink-0" />
          {state.message}
        </div>
      )}

      <div className={`mt-6 grid gap-4 ${compact ? "grid-cols-1" : "sm:grid-cols-2"}`}>
        <div>
          <label className={label} htmlFor="enq-name">Full name *</label>
          <input id="enq-name" className={field} value={form.name} onChange={(e) => set("name", e.target.value)} autoComplete="name" placeholder="Priya Sharma" />
          {errors.name && <p className="mt-1.5 text-[0.74rem] text-bad">{errors.name}</p>}
        </div>
        <div>
          <label className={label} htmlFor="enq-email">Work email *</label>
          <input id="enq-email" type="email" className={field} value={form.email} onChange={(e) => set("email", e.target.value)} autoComplete="email" placeholder="priya@company.com" />
          {errors.email && <p className="mt-1.5 text-[0.74rem] text-bad">{errors.email}</p>}
        </div>
        <div>
          <label className={label} htmlFor="enq-company">Company</label>
          <input id="enq-company" className={field} value={form.company} onChange={(e) => set("company", e.target.value)} autoComplete="organization" placeholder="Company name" />
        </div>
        <div>
          <label className={label} htmlFor="enq-phone">Phone</label>
          <input id="enq-phone" className={field} value={form.phone} onChange={(e) => set("phone", e.target.value)} autoComplete="tel" placeholder="+91 98765 43210" />
          {errors.phone && <p className="mt-1.5 text-[0.74rem] text-bad">{errors.phone}</p>}
        </div>
        <div>
          <label className={label} htmlFor="enq-service">Service</label>
          <select id="enq-service" className={field} value={form.service} onChange={(e) => set("service", e.target.value)}>
            <option value="">Select a service</option>
            {SERVICES.map((s) => (
              <option key={s.slug} value={s.name}>{s.name}</option>
            ))}
            <option value="Other">Other / not sure yet</option>
          </select>
        </div>
        <div>
          <label className={label} htmlFor="enq-budget">Budget range</label>
          <select id="enq-budget" className={field} value={form.budget} onChange={(e) => set("budget", e.target.value)}>
            <option value="">Select a range</option>
            {BUDGETS.map((b) => (
              <option key={b} value={b}>{b}</option>
            ))}
          </select>
        </div>
        <div className={compact ? "" : "sm:col-span-2"}>
          <label className={label} htmlFor="enq-message">What are you building? *</label>
          <textarea id="enq-message" rows={5} className={field} value={form.message} onChange={(e) => set("message", e.target.value)} placeholder="Context, current system, constraints, target timeline…" />
          {errors.message && <p className="mt-1.5 text-[0.74rem] text-bad">{errors.message}</p>}
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-4">
        <button type="submit" className="key key-primary" disabled={state.kind === "sending"}>
          {state.kind === "sending" ? (
            <><Loader2 size={14} className="animate-spin" /> Sending</>
          ) : (
            <>Send enquiry <ArrowRight size={14} /></>
          )}
        </button>
        <p className="text-[0.76rem] leading-relaxed text-dim">
          This opens your email app with the details filled in.
        </p>
      </div>
    </form>
  );
}
