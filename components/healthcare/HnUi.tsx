"use client";

import type { ReactNode } from "react";
import { PRODUCTS, solutionByName } from "./hnData";
import { Mark } from "./HcUi";
import { trackCta } from "@/lib/track";

/* Shared pieces for the segment first healthcare microsite (docs/healthcare-microsite-plan.md): the router, the clinics page and, next, the
   hospitals page. BASE is the one place to change when the pages move from /solutions/healthcare-new to /solutions/healthcare. */

export const Arrow = ({ size = 15 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
);

/* A button that opens the enquiry form, optionally with the type pre-selected, and records which button was used. */
export function Demo({ label = "Request a demo", where, segment, variant = "primary", className = "" }: { label?: string; where: string; segment?: string; variant?: "primary" | "ghost" | "white" | "outline"; className?: string }) {
  return (
    <a href="#" data-enquiry="" {...(segment ? { "data-enquiry-segment": segment } : {})} className={`hn-btn ${variant} ${className}`} onClick={() => trackCta(label, where)}>
      {label}<Arrow />
    </a>
  );
}

/* A solution name, the way visitors meet it. */
export function SolutionChip({ name, size = 22 }: { name: string; size?: number }) {
  const a = solutionByName(name);
  return (
    <a href={a.href} className="hn-chip">
      <Mark name={a.mark} size={size} />
      <span>{a.name}</span>
    </a>
  );
}

/* A product name, for the places that say what you buy. */
export function ProductChip({ name, size = 22 }: { name: string; size?: number }) {
  const a = PRODUCTS.find((x) => x.name === name)!;
  return (
    <a href={a.href} className="hn-chip">
      <Mark name={a.mark} size={size} />
      <span>{a.name}</span>
    </a>
  );
}

export function Head({ eyebrow, title, sub, max = 820 }: { eyebrow: string; title: ReactNode; sub?: ReactNode; max?: number }) {
  return (
    <div style={{ maxWidth: max }}>
      <p className="hn-eyebrow">{eyebrow}</p>
      <h2 className="hn-h2">{title}</h2>
      {sub ? <p className="hn-sub">{sub}</p> : null}
    </div>
  );
}

/* The closing section: a boxed gradient with one question and its buttons, as on the other healthcare pages. With rich, a team photo and floating
   app chips sit on the right, as on the current healthcare page. */
const DOTS = ["#2064B6", "#18B8D1", "#6DCCC3", "#2064B6", "#18B8D1"];
const CHIPS = [
  { app: "Patient Relationships", pos: { left: -18, top: 40 } },
  { app: "Practice Operations", pos: { right: -14, top: 104 } },
  { app: "Patient Access & Payments", pos: { left: 4, bottom: 96 } },
  { app: "Patient Engagement", pos: { right: 10, bottom: 28 } },
];

export function Close({ title, body, note, where, extra, rich = false }: { title: string; body?: string; note?: string; where: string; extra?: ReactNode; rich?: boolean }) {
  return (
    <section id="expert" className="hn-close scroll-mt-24">
      <div className="hn-wrap">
        <div className="hn-box">
          <span className="hn-ring a" /><span className="hn-ring b" />
          <div className={`hn-cin${rich ? " hn-rich" : ""}`}>
            <div>
              <p className="hn-eyebrow" style={{ color: "#B7ECF5" }}>EVOQ Healthcare</p>
              <h2 className="hn-h2" style={{ color: "#fff", maxWidth: 640 }}>{title}</h2>
              {body ? <p className="hn-sub" style={{ color: "rgba(255,255,255,.82)", maxWidth: 560 }}>{body}</p> : null}
              {note ? <p className="hn-note">{note}</p> : null}
              <div className="hn-cbtns">
                <Demo where={where} variant="white" />
                {rich ? <Demo label="Talk to an expert" where={`${where}, expert`} variant="outline" /> : null}
                {extra}
              </div>
            </div>
            {rich ? (
              <div className="hn-cph" aria-hidden="true">
                <span className="hn-cdisc" />
                <span className="hn-cimg" style={{ backgroundImage: "url(/healthcare/stock/hc-cta-team.jpg)" }} />
                {CHIPS.map((c, i) => (
                  <span key={c.app} className="hn-cchip" style={c.pos}><i style={{ background: DOTS[i] }} />{c.app}</span>
                ))}
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
