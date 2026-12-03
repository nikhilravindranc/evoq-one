"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useSearchParams } from "next/navigation";
import { HealthcareLogo } from "./HealthcareLogo";
import { Ico } from "./HnIcons";
import { BASE } from "./hnData";
import { HOSPITAL_SETTINGS } from "./hnNav";
import { PANEL, isBuilt, resolveView, type ViewId } from "./hnClinicsViews";
import { CLINICS, goView, viewHref } from "./hnClinicsLinks";
import { T } from "./hnTheme";

/* The one Healthcare header, used on every page of the microsite (in the hero and again in the sticky copy). The Healthcare logo stands alone and
   goes to the overview, so it is the home link. The menu is the audiences: For clinics and For hospitals, each with its own panel. A new audience
   or add-on is one more entry here. The active audience comes from the address, so no page passes anything in. */

type Key = "clinics" | "hospitals";

const Chev = ({ open }: { open: boolean }) => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ transition: "transform .2s", transform: open ? "rotate(180deg)" : "none" }}><path d="M6 9l6 6 6-6" /></svg>
);
const Go = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
);

export function HnHeader() {
  const path = usePathname();
  const section: Key | null = path.startsWith(CLINICS) ? "clinics" : path.startsWith(`${BASE}/hospitals`) ? "hospitals" : null;
  const [open, setOpen] = useState<Key | null>(null);
  const wrap = useRef<HTMLDivElement>(null);
  const btns = useRef<Record<Key, HTMLButtonElement | null>>({ clinics: null, hospitals: null });
  const ids = { clinics: useId(), hospitals: useId() };

  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => { if (wrap.current && !wrap.current.contains(e.target as Node)) setOpen(null); };
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(null); btns.current[open]?.focus(); } };
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("mousedown", onDoc); document.removeEventListener("keydown", onKey); };
  }, [open]);

  const item = (k: Key, label: string) => (
    <button ref={(el) => { btns.current[k] = el; }} type="button" className={`hn-mi hdr-btn${section === k ? " on" : ""}${open === k ? " open" : ""}`} aria-expanded={open === k} aria-controls={ids[k]}
      onClick={() => setOpen((o) => (o === k ? null : k))}>
      <span>{label}</span><Chev open={open === k} />
    </button>
  );

  return (
    <>
      <style>{css}</style>
      <Link href={BASE} className="hn-sticky-logo shrink-0 no-underline" aria-label="Healthcare overview" aria-current={path === BASE ? "page" : undefined}><HealthcareLogo /></Link>
      <div className="hdr" ref={wrap}>
        <nav aria-label="Healthcare" className="hn-menu hdr-nav">
          {item("clinics", "For clinics")}
          {item("hospitals", "For hospitals")}
        </nav>
        {open === "clinics" ? <ClinicsPanel id={ids.clinics} onClinics={section === "clinics"} close={() => setOpen(null)} /> : null}
        {open === "hospitals" ? <HospitalsPanel id={ids.hospitals} close={() => setOpen(null)} /> : null}
      </div>
    </>
  );
}

/* Rendered only while open, so reading the address here does not make the static pages wait for it. */
function ClinicsPanel({ id, onClinics, close }: { id: string; onClinics: boolean; close: () => void }) {
  const view = resolveView(useSearchParams().get("for"));
  const current: ViewId | null = onClinics ? view : null;
  const pick = (e: React.MouseEvent, to: ViewId) => {
    close();
    if (!onClinics || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    goView(to);
  };
  return (
    <div id={id} className="hdr-panel hdr-clin" role="region" aria-label="For clinics">
      {PANEL.map((g) => (
        <div key={g.title} className="hdr-col">
          <p className="hdr-h">{g.title}</p>
          <ul>
            {g.items.map((it) => {
              const inner = (
                <>
                  <i className="hdr-ic">{it.face ? <Image src={`/healthcare/avatars/${it.face}.jpg`} alt="" width={34} height={34} /> : it.icon ? <Ico n={it.icon} size={18} /> : null}</i>
                  <span><b>{it.label}</b>{it.line ? <small>{it.line}</small> : null}</span>
                </>
              );
              return (
                <li key={it.id}>
                  {isBuilt(it.id) ? (
                    <Link href={viewHref(it.id)} className={`hdr-it${current === it.id ? " on" : ""}`} aria-current={current === it.id ? "page" : undefined} onClick={(e) => pick(e, it.id)}>{inner}</Link>
                  ) : (
                    <span className="hdr-it off" aria-disabled="true" title="Not built yet">{inner}</span>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      ))}
      <div className="hdr-foot"><Link href={CLINICS} onClick={(e) => pick(e, "overview")}>See the clinics overview<Go /></Link></div>
    </div>
  );
}

function HospitalsPanel({ id, close }: { id: string; close: () => void }) {
  return (
    <div id={id} className="hdr-panel hdr-hosp" role="region" aria-label="For hospitals">
      <div className="hdr-intro">
        <span className="hdr-s s1" aria-hidden="true" /><span className="hdr-s s2" aria-hidden="true" />
        <p className="hdr-eyebrow">For hospitals</p>
        <h3>Beside the system you already run.</h3>
        <Link href={`${BASE}/hospitals`} className="hdr-go" onClick={close}>See EVOQ for hospitals<Go /></Link>
      </div>
      <div className="hdr-col">
        <p className="hdr-h">Your setting</p>
        <ul>
          {HOSPITAL_SETTINGS.map((s) => (
            <li key={s.k}>
              <Link href={`${BASE}/hospitals#settings`} className="hdr-it" onClick={close}>
                <i className="hdr-ic"><Ico n={s.icon} size={18} /></i>
                <span><b>{s.k}</b><small>{s.d}</small></span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

const css = `
  .hdr{position:static;min-width:0}
  .hdr .hn-menu{overflow:visible}
  button.hdr-btn{display:inline-flex;align-items:center;gap:6px;border:0;background:transparent;font-family:inherit;cursor:pointer}
  button.hdr-btn.open{background:#F1F5F7;color:#31465A}
  .hdr-panel{position:absolute;left:24px;right:24px;top:calc(100% + 6px);z-index:70;display:grid;gap:8px 28px;border-radius:26px;background:#fff;box-shadow:0 30px 60px -20px rgba(31,36,48,.45),0 2px 6px rgba(31,36,48,.08),inset 0 0 0 1px rgba(31,36,48,.05);animation:hdrIn .16s ease both}
  .hdr-clin{max-width:1040px;grid-template-columns:minmax(0,1fr) minmax(0,1.15fr) minmax(0,.9fr);padding:22px 24px 16px}
  .hdr-hosp{max-width:760px;grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr);gap:14px;padding:14px}
  .hdr-h{margin:0 0 8px 8px;font-size:12px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:${T.blue}}
  .hdr-col ul{list-style:none;margin:0;padding:0;display:grid;gap:2px}
  .hdr-hosp .hdr-col{padding:10px 10px 6px 4px}
  .hdr-it{display:flex;align-items:center;gap:12px;padding:8px;border-radius:14px;text-decoration:none;color:${T.navy};transition:background .15s}
  a.hdr-it:hover{background:#F1F6FC}
  a.hdr-it:focus-visible{outline:3px solid ${T.blue};outline-offset:1px}
  .hdr-it.on{background:#E6F0FD}
  .hdr-it.off{opacity:.5;cursor:default}
  .hdr-ic{flex:none;display:grid;place-items:center;width:34px;height:34px;border-radius:11px;background:#E6F0FD;color:${T.blue};font-style:normal;overflow:hidden}
  .hdr-ic img{border-radius:50%;object-fit:cover}
  .hdr-it span{display:grid;min-width:0}.hdr-it b{font-size:14.5px;font-weight:600}.hdr-it small{font-size:12.5px;line-height:1.4;color:${T.soft}}
  .hdr-foot{grid-column:1 / -1;margin-top:6px;padding-top:12px;border-top:1px solid rgba(16,42,67,.08)}
  .hdr-foot a{display:inline-flex;align-items:center;gap:8px;font-size:14px;font-weight:700;color:${T.blue};text-decoration:none}.hdr-foot a:hover{text-decoration:underline}
  .hdr-intro{position:relative;overflow:hidden;border-radius:20px;padding:22px;min-height:190px;display:flex;flex-direction:column;justify-content:space-between;background:linear-gradient(160deg,#C9DEFB,#D3EEEA);color:${T.navy}}
  .hdr-eyebrow{margin:0;font-size:12px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:${T.blue}}
  .hdr-intro h3{position:relative;margin:10px 0 0;font-family:var(--font-display),system-ui,sans-serif;font-size:21px;line-height:1.2;font-weight:700;color:${T.navy};max-width:15ch}
  .hdr-s{position:absolute;border-radius:50%;background:rgba(255,255,255,.5)}
  .hdr-s.s1{right:-30px;top:-30px;width:120px;height:120px}.hdr-s.s2{right:30px;bottom:-40px;width:90px;height:90px;background:rgba(109,204,195,.55)}
  .hdr-go{position:relative;display:inline-flex;align-items:center;gap:8px;margin-top:14px;font-size:14.5px;font-weight:700;color:${T.blue};text-decoration:none}.hdr-go:hover{text-decoration:underline}
  .hdr-go:focus-visible,.hdr-foot a:focus-visible{outline:3px solid ${T.blue};outline-offset:3px;border-radius:6px}
  @keyframes hdrIn{from{opacity:0;transform:translateY(-6px)}to{opacity:1;transform:none}}
  @media (prefers-reduced-motion:reduce){.hdr-panel{animation:none}}
  @media (max-width:900px){.hdr-clin{grid-template-columns:1fr 1fr}.hdr-clin .hdr-col:nth-child(3){grid-column:1 / -1}.hdr-hosp{grid-template-columns:1fr}.hdr-intro{min-height:0}}
  @media (max-width:640px){.hdr-panel{left:12px;right:12px;max-height:72vh;overflow-y:auto;border-radius:22px}.hdr-clin{grid-template-columns:1fr;padding:16px}}
`;
