"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { BASE } from "./hnData";
import { T } from "./hnTheme";

/* The healthcare sub menu (docs/healthcare-landing-plan.md, section 3): Overview, Who we're for (a panel), Solutions (a plain link to the
   Solutions page). Resources and Pricing stay out until they exist. Until the Clinics and Hospitals pages are rebuilt, their cards link to
   the current review pages; the type, role and size links join the Clinics card with that page. */

export type MenuKey = "overview" | "who" | "solutions";

const Chev = ({ open }: { open: boolean }) => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ transition: "transform .2s", transform: open ? "rotate(180deg)" : "none" }}><path d="M6 9l6 6 6-6" /></svg>
);
const Go = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
);

const AUDIENCES = [
  {
    name: "Clinics", href: `${BASE}/clinics`, cta: "See EVOQ for clinics",
    line: "General, dental, aesthetics, wellness and multi-specialty clinics.",
    icon: <><path d="M12 21s-7-4.4-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 11c0 5.6-7 10-7 10z" /><path d="M9 12h6M12 9v6" /></>,
  },
  {
    name: "Hospitals", href: `${BASE}/hospitals`, cta: "See EVOQ for hospitals",
    line: "Hospitals, diagnostic centres and multi-location groups, beside the system you already run.",
    icon: <><path d="M4 21V6a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1v15M15 10h4a1 1 0 0 1 1 1v10M2 21h20" /><path d="M9.5 9v5M7 11.5h5" /></>,
  },
];

export function HnMenu({ active }: { active: MenuKey }) {
  const [open, setOpen] = useState(false);
  const btn = useRef<HTMLButtonElement>(null);
  const wrap = useRef<HTMLDivElement>(null);
  const panelId = useId();

  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => { if (wrap.current && !wrap.current.contains(e.target as Node)) setOpen(false); };
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(false); btn.current?.focus(); } };
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("mousedown", onDoc); document.removeEventListener("keydown", onKey); };
  }, [open]);

  return (
    <div className="hmn" ref={wrap}>
      <style>{css}</style>
      <nav aria-label="Healthcare" className="hn-menu">
        <Link href={BASE} className={`hn-mi${active === "overview" ? " on" : ""}`} aria-current={active === "overview" ? "page" : undefined}>Overview</Link>
        <button ref={btn} type="button" className={`hn-mi hmn-btn${active === "who" ? " on" : ""}${open ? " open" : ""}`} aria-expanded={open} aria-controls={panelId} onClick={() => setOpen((o) => !o)}>
          <span>Who we&apos;re for</span><Chev open={open} />
        </button>
        <Link href={`${BASE}/solutions`} className={`hn-mi${active === "solutions" ? " on" : ""}`} aria-current={active === "solutions" ? "page" : undefined}>Solutions</Link>
      </nav>

      {open ? (
        <div id={panelId} className="hmn-panel" role="region" aria-label="Who we're for">
          <div className="hmn-intro">
            <span className="hmn-s s1" aria-hidden="true" /><span className="hmn-s s2" aria-hidden="true" />
            <p className="hmn-eyebrow">Who we&apos;re for</p>
            <h3>Choose the view for your setting.</h3>
            <span className="hmn-faces" aria-hidden="true">
              {["sarah", "noah", "olivia"].map((n) => <Image key={n} src={`/healthcare/avatars/${n}.jpg`} alt="" width={40} height={40} />)}
            </span>
          </div>
          {AUDIENCES.map((a) => (
            <Link key={a.name} href={a.href} className="hmn-card" onClick={() => setOpen(false)}>
              <span className="hmn-ic"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{a.icon}</svg></span>
              <b>{a.name}</b>
              <span className="hmn-line">{a.line}</span>
              <span className="hmn-go">{a.cta}<Go /></span>
            </Link>
          ))}
        </div>
      ) : null}
    </div>
  );
}

const css = `
  .hmn{position:static;min-width:0}
  .hmn .hn-menu{overflow:visible}
  button.hmn-btn{display:inline-flex;align-items:center;gap:6px;border:0;background:transparent;font-family:inherit;cursor:pointer}
  button.hmn-btn.open{background:#F1F5F7;color:#31465A}
  .hmn-panel{position:absolute;left:24px;right:24px;top:calc(100% + 6px);z-index:70;max-width:1000px;display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1fr) minmax(0,1fr);gap:12px;padding:14px;border-radius:28px;background:#fff;box-shadow:0 30px 60px -20px rgba(31,36,48,.45),0 2px 6px rgba(31,36,48,.08),inset 0 0 0 1px rgba(31,36,48,.05);animation:hmnIn .16s ease both}
  .hmn-intro{position:relative;overflow:hidden;border-radius:20px;padding:22px;min-height:210px;display:flex;flex-direction:column;justify-content:space-between;background:linear-gradient(160deg,#C9DEFB,#D3EEEA);color:${T.navy}}
  .hmn-eyebrow{margin:0;font-size:12px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:${T.blue}}
  .hmn-intro h3{position:relative;margin:10px 0 0;font-family:var(--font-display),system-ui,sans-serif;font-size:22px;line-height:1.2;font-weight:700;color:${T.navy};max-width:15ch}
  .hmn-s{position:absolute;border-radius:50%;background:rgba(255,255,255,.5)}
  .hmn-s.s1{right:-30px;top:-30px;width:120px;height:120px}.hmn-s.s2{right:30px;bottom:-40px;width:90px;height:90px;background:rgba(109,204,195,.55)}
  .hmn-faces{position:relative;display:flex}
  .hmn-faces img{width:40px;height:40px;border-radius:50%;object-fit:cover;box-shadow:0 0 0 3px #fff}
  .hmn-faces img+img{margin-left:-10px}
  .hmn-card{display:flex;flex-direction:column;gap:8px;padding:22px;border-radius:20px;background:${T.pale};color:${T.navy};text-decoration:none;box-shadow:inset 0 0 0 1px rgba(16,42,67,.07);transition:background .2s,transform .2s,box-shadow .2s}
  .hmn-card:hover{background:${T.blueMist};transform:translateY(-2px);box-shadow:inset 0 0 0 1px rgba(32,100,182,.25),0 14px 28px -16px rgba(16,42,67,.3)}
  .hmn-card:focus-visible{outline:3px solid ${T.blue};outline-offset:2px}
  .hmn-ic{display:grid;place-items:center;width:46px;height:46px;border-radius:14px;background:#fff;color:${T.blue};box-shadow:0 6px 16px -8px rgba(16,42,67,.3)}
  .hmn-card b{margin-top:6px;font-family:var(--font-display),system-ui,sans-serif;font-size:20px}
  .hmn-line{font-size:14.5px;line-height:1.5;color:${T.soft};flex:1}
  .hmn-go{display:inline-flex;align-items:center;gap:8px;margin-top:8px;font-size:14.5px;font-weight:700;color:${T.blue}}
  @keyframes hmnIn{from{opacity:0;transform:translateY(-6px)}to{opacity:1;transform:none}}
  @media (prefers-reduced-motion:reduce){.hmn-panel{animation:none}}
  @media (max-width:900px){.hmn-panel{grid-template-columns:1fr 1fr}.hmn-intro{display:none}}
  @media (max-width:640px){.hmn-panel{left:12px;right:12px;grid-template-columns:1fr;max-height:70vh;overflow-y:auto;border-radius:22px}}
`;
