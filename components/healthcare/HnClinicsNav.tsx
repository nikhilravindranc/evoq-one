"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { HealthcareLogo } from "./HealthcareLogo";
import { Ico } from "./HnIcons";
import { BASE } from "./hnData";
import { T } from "./hnTheme";
import { PANEL, isBuilt, resolveView, type ViewId } from "./hnClinicsViews";
import { CLINICS, goView, viewHref } from "./hnClinicsLinks";

/* The dedicated Clinics header (docs/healthcare-clinics-microsite-plan.md, section 4): the Healthcare logo with "Clinics", one "Who it's for" panel
   (by practice type, by specialty, by role) and, on the right, a Healthcare switcher with Overview, For clinics and For hospitals. The items in the
   panel are real links; choosing one changes the page in place. It is used in the hero and again in the sticky copy. */

const Chev = ({ open }: { open: boolean }) => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ transition: "transform .2s", transform: open ? "rotate(180deg)" : "none" }}><path d="M6 9l6 6 6-6" /></svg>
);
const GridIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="3" width="7" height="7" rx="1.5" /><rect x="3" y="14" width="7" height="7" rx="1.5" /><rect x="14" y="14" width="7" height="7" rx="1.5" /></svg>
);

function useDismiss(open: boolean, close: () => void, ref: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) close(); };
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") close(); };
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("mousedown", onDoc); document.removeEventListener("keydown", onKey); };
  }, [open, close, ref]);
}

export function HnClinicsNav() {
  const view = resolveView(useSearchParams().get("for"));
  const [who, setWho] = useState(false);
  const [hc, setHc] = useState(false);
  const whoRef = useRef<HTMLDivElement>(null);
  const hcRef = useRef<HTMLDivElement>(null);
  const whoId = useId();
  const hcId = useId();

  useDismiss(who, () => setWho(false), whoRef);
  useDismiss(hc, () => setHc(false), hcRef);

  const pick = (e: React.MouseEvent, id: ViewId) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    setWho(false);
    goView(id);
  };

  return (
    <>
      <style>{css}</style>
      <a href={CLINICS} className="cn-logo shrink-0 no-underline" onClick={(e) => pick(e, "overview")}><HealthcareLogo label="Clinics" /></a>

      <div className="cn-who" ref={whoRef}>
        <button type="button" className={`hn-mi cn-btn${who ? " open" : ""}${view !== "overview" ? " on" : ""}`} aria-expanded={who} aria-controls={whoId} onClick={() => setWho((o) => !o)}>
          <span>Who it&apos;s for</span><Chev open={who} />
        </button>
        {who ? (
          <div id={whoId} className="cn-panel" role="region" aria-label="Who it's for">
            {PANEL.map((g) => (
              <div key={g.title} className="cn-col">
                <p className="cn-h">{g.title}</p>
                <ul>
                  {g.items.map((it) => {
                    const built = isBuilt(it.id);
                    const inner = (
                      <>
                        <i className="cn-ic">{it.face ? <Image src={`/healthcare/avatars/${it.face}.jpg`} alt="" width={34} height={34} /> : it.icon ? <Ico n={it.icon} size={18} /> : null}</i>
                        <span><b>{it.label}</b>{it.line ? <small>{it.line}</small> : null}</span>
                      </>
                    );
                    return (
                      <li key={it.id}>
                        {built ? (
                          <a href={viewHref(it.id)} className={`cn-it${view === it.id ? " on" : ""}`} aria-current={view === it.id ? "page" : undefined} onClick={(e) => pick(e, it.id)}>{inner}</a>
                        ) : (
                          <span className="cn-it off" aria-disabled="true" title="Not built yet">{inner}</span>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
            <div className="cn-foot"><a href={CLINICS} onClick={(e) => pick(e, "overview")}>Not sure? Go to the Clinics overview</a></div>
          </div>
        ) : null}
      </div>

      <div className="cn-hc" ref={hcRef}>
        <button type="button" className="cn-pill" aria-expanded={hc} aria-controls={hcId} onClick={() => setHc((o) => !o)}>
          <span className="cn-pm"><GridIcon /></span><span>Healthcare</span><Chev open={hc} />
        </button>
        {hc ? (
          <div id={hcId} className="cn-menu" role="region" aria-label="Healthcare">
            <Link href={BASE} onClick={() => setHc(false)}><span><b>Overview</b><small>Healthcare for clinics and hospitals</small></span></Link>
            <Link href={CLINICS} className="on" aria-current="page" onClick={() => setHc(false)}><span><b>For clinics</b><small>General, dental, aesthetics and more</small></span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 12 5 5 9-10" /></svg></Link>
            <Link href={`${BASE}/hospitals`} onClick={() => setHc(false)}><span><b>For hospitals</b><small>Beside the system you already run</small></span></Link>
          </div>
        ) : null}
      </div>
    </>
  );
}

const css = `
  .cn-who{position:static;min-width:0}
  .cn-btn{display:inline-flex;align-items:center;gap:6px;border:0;background:transparent;font-family:inherit;cursor:pointer}
  .cn-btn.open{background:#F1F5F7;color:#31465A}
  .cn-panel{position:absolute;left:24px;right:24px;top:calc(100% + 6px);z-index:70;max-width:1040px;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.15fr) minmax(0,.9fr);gap:8px 28px;padding:22px 24px 16px;border-radius:26px;background:#fff;box-shadow:0 30px 60px -20px rgba(31,36,48,.45),0 2px 6px rgba(31,36,48,.08),inset 0 0 0 1px rgba(31,36,48,.05);animation:cnIn .16s ease both}
  .cn-h{margin:0 0 8px 8px;font-size:12px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:${T.blue}}
  .cn-col ul{list-style:none;margin:0;padding:0;display:grid;gap:2px}
  .cn-it{display:flex;align-items:center;gap:12px;padding:8px;border-radius:14px;text-decoration:none;color:${T.navy};transition:background .15s}
  a.cn-it:hover{background:#F1F6FC}
  a.cn-it:focus-visible{outline:3px solid ${T.blue};outline-offset:1px}
  .cn-it.on{background:#E6F0FD}
  .cn-it.off{opacity:.5;cursor:default}
  .cn-ic{flex:none;display:grid;place-items:center;width:34px;height:34px;border-radius:11px;background:#E6F0FD;color:${T.blue};font-style:normal;overflow:hidden}
  .cn-ic img{border-radius:50%;object-fit:cover}
  .cn-it span{display:grid;min-width:0}.cn-it b{font-size:14.5px;font-weight:600}.cn-it small{font-size:12.5px;color:${T.soft}}
  .cn-foot{grid-column:1 / -1;margin-top:6px;padding-top:12px;border-top:1px solid rgba(16,42,67,.08)}
  .cn-foot a{font-size:14px;font-weight:700;color:${T.blue};text-decoration:none}.cn-foot a:hover{text-decoration:underline}
  .cn-hc{position:relative;margin-left:auto;flex:none}
  .cn-pill{display:inline-flex;align-items:center;gap:8px;padding:8px 14px;border-radius:999px;border:1px solid rgba(49,70,90,.14);background:#fff;font-family:inherit;font-size:13px;font-weight:600;color:rgba(49,70,90,.8);cursor:pointer}
  .cn-pill:hover{border-color:${T.blue}}.cn-pill:focus-visible{outline:3px solid ${T.blue};outline-offset:2px}
  .cn-pm{color:${T.blue};display:inline-flex}
  .cn-menu{position:absolute;right:0;top:calc(100% + 8px);z-index:70;width:290px;padding:8px;border-radius:20px;background:#fff;box-shadow:0 24px 50px -18px rgba(31,36,48,.45),inset 0 0 0 1px rgba(31,36,48,.06);animation:cnIn .16s ease both}
  .cn-menu a{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 12px;border-radius:14px;text-decoration:none;color:${T.navy}}
  .cn-menu a:hover{background:#F1F6FC}.cn-menu a.on{background:#E6F0FD;color:${T.blue}}
  .cn-menu a:focus-visible{outline:3px solid ${T.blue};outline-offset:1px}
  .cn-menu span{display:grid}.cn-menu b{font-size:14px}.cn-menu small{font-size:12.5px;color:${T.soft}}
  @keyframes cnIn{from{opacity:0;transform:translateY(-6px)}to{opacity:1;transform:none}}
  @media (prefers-reduced-motion:reduce){.cn-panel,.cn-menu{animation:none}}
  @media (max-width:900px){.cn-panel{grid-template-columns:1fr 1fr}.cn-col:nth-child(3){grid-column:1 / -1}}
  @media (max-width:640px){.cn-panel{left:12px;right:12px;grid-template-columns:1fr;max-height:72vh;overflow-y:auto;border-radius:22px;padding:16px}.cn-pill>span:nth-child(2){display:none}}
`;
