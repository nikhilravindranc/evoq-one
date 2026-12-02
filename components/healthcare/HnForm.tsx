"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { trackLead } from "@/lib/track";
import { T } from "./hnTheme";

/* The one healthcare demo form (docs/healthcare-landing-plan.md, section 2). Built once with two looks:
   - HnEnquiry: the modal. It opens from any element carrying data-enquiry, so server rendered pages need no client wiring.
   - HnEnquiryForm variant="inline": the same form on the page, ready for the campaign version of the Clinics page.
   Context travels with the button: data-enquiry-segment pre-selects the type, data-enquiry-where names the section, and
   data-enquiry-context ("Dental|Small clinic|Front desk") shows what the visitor chose. Nothing in the tracking is personal.
   Like the other EVOQ enquiry forms, it records the lead event and does not send the details anywhere yet. */

type Ctx = { segment: string; where: string; context: string[] };
const EMPTY: Ctx = { segment: "", where: "", context: [] };

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function HnEnquiryForm({
  segments, segmentLabel = "Type of organization", placeholder = "Tell us how you work today...", ctx = EMPTY, variant = "modal", onDone, onCancel,
}: { segments: string[]; segmentLabel?: string; placeholder?: string; ctx?: Ctx; variant?: "modal" | "inline"; onDone?: () => void; onCancel?: () => void }) {
  const uid = useId();
  const [done, setDone] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const first = useRef<HTMLInputElement>(null);
  const id = (n: string) => `${uid}-${n}`;

  useEffect(() => { if (variant === "modal") first.current?.focus(); }, [variant]);

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const next: Record<string, string> = {};
    if (!String(f.get("name") ?? "").trim()) next.name = "Enter your name.";
    if (!String(f.get("org") ?? "").trim()) next.org = "Enter your organization.";
    const email = String(f.get("email") ?? "").trim();
    if (!email) next.email = "Enter your work email.";
    else if (!EMAIL.test(email)) next.email = "Enter an email address like jane@company.com.";
    setErrors(next);
    const bad = Object.keys(next)[0];
    if (bad) { (e.currentTarget.elements.namedItem(bad) as HTMLElement | null)?.focus(); return; }
    trackLead("healthcare_demo", { source: ctx.where || undefined, industry: "healthcare", org_type: String(f.get("segment") ?? "") || undefined });
    setDone(true);
    onDone?.();
  }

  if (done) {
    return (
      <div className="hq-done" role="status">
        <span className="hq-tick" aria-hidden="true">✓</span>
        <h2>Thanks, we have your request</h2>
        <p>A healthcare specialist from EVOQ will get in touch shortly to plan your demo.</p>
      </div>
    );
  }

  const err = (n: string) => (errors[n] ? <small id={id(n + "-e")} className="hq-err">{errors[n]}</small> : null);
  const aria = (n: string) => ({ "aria-invalid": errors[n] ? true : undefined, "aria-describedby": errors[n] ? id(n + "-e") : undefined });

  return (
    <form className={`hq-form ${variant}`} onSubmit={submit} noValidate>
      <p className="hq-eyebrow">EVOQ Healthcare</p>
      <h2>Request a demo</h2>
      <p className="hq-lead">Tell us how you work today. We will show where EVOQ fits.</p>
      {ctx.context.length ? (
        <ul className="hq-ctx" aria-label="Your selection">{ctx.context.map((c) => <li key={c}>{c}</li>)}</ul>
      ) : null}
      <div className="hq-grid">
        <div><label htmlFor={id("name")}>Name <b aria-hidden="true">*</b></label><input id={id("name")} name="name" ref={first} type="text" autoComplete="name" placeholder="Jane Smith" {...aria("name")} />{err("name")}</div>
        <div><label htmlFor={id("org")}>Organization <b aria-hidden="true">*</b></label><input id={id("org")} name="org" type="text" autoComplete="organization" placeholder="Brightwell Clinic" {...aria("org")} />{err("org")}</div>
        <div><label htmlFor={id("email")}>Work email <b aria-hidden="true">*</b></label><input id={id("email")} name="email" type="email" autoComplete="email" placeholder="jane@company.com" {...aria("email")} />{err("email")}</div>
        <div><label htmlFor={id("phone")}>Phone</label><input id={id("phone")} name="phone" type="tel" autoComplete="tel" placeholder="+91 98765 43210" /></div>
      </div>
      <div className="hq-row">
        <label htmlFor={id("segment")}>{segmentLabel}</label>
        <select id={id("segment")} name="segment" defaultValue={segments.includes(ctx.segment) ? ctx.segment : ""}>
          <option value="" disabled>Select one</option>
          {segments.map((s) => <option key={s}>{s}</option>)}
        </select>
      </div>
      <div className="hq-row">
        <label htmlFor={id("msg")}>How can we help?</label>
        <textarea id={id("msg")} name="msg" rows={3} placeholder={placeholder} />
      </div>
      <div className="hq-actions">
        {onCancel ? <button type="button" className="hq-cancel" onClick={onCancel}>Cancel</button> : null}
        <button type="submit" className="hq-send">Request a demo</button>
      </div>
    </form>
  );
}

export function HnEnquiry({ segments, segmentLabel, placeholder }: { segments: string[]; segmentLabel?: string; placeholder?: string }) {
  const [open, setOpen] = useState(false);
  const [ctx, setCtx] = useState<Ctx>(EMPTY);
  const [shown, setShown] = useState(0);
  const opener = useRef<HTMLElement | null>(null);
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as HTMLElement).closest("[data-enquiry]") as HTMLElement | null;
      if (!el) return;
      e.preventDefault();
      opener.current = el;
      setCtx({
        segment: el.getAttribute("data-enquiry-segment") || document.documentElement.dataset.enquirySegment || "",
        where: el.getAttribute("data-enquiry-where") || "",
        context: (el.getAttribute("data-enquiry-context") || "").split("|").map((x) => x.trim()).filter(Boolean),
      });
      setShown((n) => n + 1);
      setOpen(true);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [open]);

  function close() {
    setOpen(false);
    opener.current?.focus?.();
  }

  if (!open) return null;
  return (
    <div className="hq-back" onClick={close}>
      <style>{css}</style>
      <div role="dialog" aria-modal="true" aria-label="Request a demo" className="hq-card" onClick={(e) => e.stopPropagation()}>
        <button type="button" aria-label="Close" className="hq-x" onClick={close}>×</button>
        <HnEnquiryForm key={shown} segments={segments} segmentLabel={segmentLabel} placeholder={placeholder} ctx={ctx} onCancel={close} />
      </div>
    </div>
  );
}

/* The inline look, for pages that show the form instead of opening it. */
export function HnEnquiryInline(props: { segments: string[]; segmentLabel?: string; placeholder?: string; ctx?: Ctx }) {
  return <div className="hq-inline"><style>{css}</style><HnEnquiryForm {...props} variant="inline" /></div>;
}

const css = `
  .hq-back{position:fixed;inset:0;z-index:200;background:rgba(15,23,42,.55);backdrop-filter:blur(4px);-webkit-backdrop-filter:blur(4px);display:flex;align-items:center;justify-content:center;padding:20px;font-family:var(--font-sans),system-ui,sans-serif}
  .hq-card{position:relative;width:100%;max-width:560px;max-height:92vh;overflow-y:auto;background:#fff;border-radius:28px;box-shadow:0 40px 80px -20px rgba(15,23,42,.5);padding:34px 36px 30px}
  .hq-x{position:absolute;top:18px;right:18px;width:40px;height:40px;border-radius:12px;border:1px solid #D6DEE4;background:#fff;color:${T.soft};font-size:22px;line-height:1;cursor:pointer}
  .hq-x:hover{background:${T.mist}}
  .hq-x:focus-visible,.hq-form input:focus-visible,.hq-form select:focus-visible,.hq-form textarea:focus-visible,.hq-send:focus-visible,.hq-cancel:focus-visible{outline:3px solid ${T.blue};outline-offset:2px}
  .hq-eyebrow{margin:0 0 8px;font-size:12px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:${T.blue}}
  .hq-form h2{margin:0 0 8px;font-family:var(--font-display),system-ui,sans-serif;font-size:28px;line-height:1.15;letter-spacing:-.01em;color:${T.navy}}
  .hq-lead{margin:0 0 18px;font-size:15px;line-height:1.55;color:${T.soft}}
  .hq-ctx{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 18px;padding:0;list-style:none}
  .hq-ctx li{padding:6px 12px;border-radius:999px;background:${T.blueMist};color:${T.blue};font-size:13px;font-weight:700}
  .hq-grid{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-bottom:16px}
  .hq-grid>div{min-width:0}
  .hq-row{margin-bottom:16px}
  .hq-form label{display:block;margin-bottom:7px;font-size:12px;font-weight:700;letter-spacing:.05em;text-transform:uppercase;color:${T.slate}}
  .hq-form label b{color:#C2410C}
  .hq-form input,.hq-form select,.hq-form textarea{width:100%;box-sizing:border-box;padding:13px 14px;border-radius:12px;border:1px solid #CBD5E1;background:#fff;font-family:inherit;font-size:15px;color:${T.ink};outline:none}
  .hq-form textarea{resize:vertical;min-height:84px}
  .hq-form input:hover,.hq-form select:hover,.hq-form textarea:hover{border-color:#94A3B8}
  .hq-form [aria-invalid="true"]{border-color:#C2410C;background:#FFF8F5}
  .hq-err{display:block;margin-top:6px;font-size:13px;color:#B23A0E}
  .hq-actions{display:flex;justify-content:flex-end;gap:10px;margin-top:22px}
  .hq-send,.hq-cancel{min-height:48px;padding:0 24px;border-radius:999px;font-family:inherit;font-size:15px;font-weight:700;cursor:pointer}
  .hq-send{border:0;background:${T.blue};color:#fff;box-shadow:0 12px 24px -12px rgba(32,100,182,.6)}
  .hq-send:hover{background:#185596}
  .hq-cancel{border:1px solid #CBD5E1;background:#fff;color:${T.navy}}
  .hq-cancel:hover{background:${T.mist}}
  .hq-done{padding:30px 8px 14px;text-align:center}
  .hq-done h2{margin:0 0 8px;font-family:var(--font-display),system-ui,sans-serif;font-size:24px;color:${T.navy}}
  .hq-done p{margin:0;font-size:15px;line-height:1.6;color:${T.soft}}
  .hq-tick{display:inline-grid;place-items:center;width:56px;height:56px;margin-bottom:16px;border-radius:50%;background:${T.mint};color:${T.navy};font-size:26px;font-weight:700}
  .hq-inline .hq-form{padding:32px;border-radius:28px;background:#fff;box-shadow:0 30px 70px rgba(16,42,67,.14),0 0 0 1px rgba(16,42,67,.06)}
  @media (max-width:560px){
    .hq-card{padding:28px 20px 22px;border-radius:24px}
    .hq-grid{grid-template-columns:1fr}
    .hq-actions{flex-direction:column-reverse}
    .hq-send,.hq-cancel{width:100%}
  }
  @media (prefers-reduced-motion:no-preference){.hq-card{animation:hqIn .18s ease both}@keyframes hqIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}}
`;
