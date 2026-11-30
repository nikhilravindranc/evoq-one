"use client";

import { C } from "./hcData";
import { Av, type Face } from "./HnFaces";
import { Ico, type IconName } from "./HnIcons";
import { Arrow } from "./HnUi";
import { trackCta } from "@/lib/track";

/* One of the two path cards in the router hero. The photo shows the setting, and a few small activity cards sit on it to say what happens there
   with EVOQ. The title link covers the whole card, and the small links for the types it covers sit above that cover so each can be clicked on
   its own. Every click records which audience, or which type, was chosen. The people and names in the activity cards are made up. */

export type Activity = { t: string; d: string; face?: Face; ic?: IconName };

export function Path({ id, href, chipHref, photo, pos, ac, label, title, chips, cta, activity }: { id: string; href: string; chipHref: string; photo: string; pos: string; ac: string; label: string; title: string; chips: string[]; cta: string; activity: Activity[] }) {
  return (
    <div className="hn-path" style={{ ["--ac" as string]: ac }}>
      <style>{css}</style>
      <span className="hn-pph" style={{ backgroundImage: `url(${photo})`, backgroundPosition: pos }} role="img" aria-label={`${label} photograph`}>
        <span className="hn-pact" aria-hidden="true">
          {activity.map((a, i) => (
            <span key={a.t} className="hn-pa" style={{ ["--i" as string]: i }}>
              {a.face ? <Av who={a.face} size={26} /> : <i className="hn-pai"><Ico n={a.ic ?? "tick"} size={15} sw={2.2} /></i>}
              <span><b>{a.t}</b><small>{a.d}</small></span>
            </span>
          ))}
        </span>
      </span>
      <div className="hn-pb">
        <span className="hn-pl">{label}</span>
        <a href={href} className="hn-pt" onClick={() => trackCta(`door_${id}`, "router")}>{title}</a>
        <div className="hn-pchips">
          {chips.map((c) => (
            <a key={c} href={chipHref} className="hn-pchip" onClick={() => trackCta(`door_${id}_${c}`, "router")}>{c}</a>
          ))}
        </div>
        <span className="hn-pc">{cta}<Arrow /></span>
      </div>
    </div>
  );
}

const css = `
  .hn-path{position:relative;display:grid;grid-template-columns:270px minmax(0,1fr);border-radius:28px;overflow:hidden;background:#fff;border:1px solid ${C.LINE};box-shadow:0 26px 46px -34px rgba(16,42,67,.55);transition:transform .25s,box-shadow .25s,border-color .25s}
  .hn-path:hover{transform:translateY(-3px);border-color:var(--ac);box-shadow:0 34px 56px -34px rgba(16,42,67,.6)}
  .hn-path:focus-within{border-color:var(--ac)}
  .hn-pph{position:relative;display:block;min-height:100%;background-size:cover}
  .hn-pact{position:absolute;left:10px;right:10px;bottom:10px;display:grid;gap:6px;justify-items:start}
  .hn-pa{display:inline-flex;align-items:center;gap:8px;max-width:100%;padding:6px 12px 6px 7px;border-radius:14px;background:rgba(255,255,255,.96);box-shadow:0 10px 22px -12px rgba(16,42,67,.55);animation:hnPa .6s cubic-bezier(.2,.7,.2,1) both;animation-delay:calc(.35s + var(--i) * .22s)}
  .hn-pa:nth-child(2){margin-left:14px}
  .hn-pa:nth-child(3){margin-left:4px}
  .hn-pa > span{display:grid;gap:0;min-width:0}
  .hn-pa b{font-size:11.5px;line-height:1.25;font-weight:700;color:${C.NAVY};white-space:nowrap}
  .hn-pa small{font-size:10.5px;line-height:1.25;color:${C.SOFT};font-weight:500;white-space:nowrap}
  .hn-pai{flex:none;display:flex;align-items:center;justify-content:center;width:26px;height:26px;border-radius:50%;background:#E6F0FD;color:${C.BLUE}}
  @keyframes hnPa{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
  .hn-pb{display:flex;flex-direction:column;gap:10px;padding:22px 26px 22px}
  .hn-pl{font-size:12.5px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:var(--ac)}
  .hn-pt{font-family:var(--font-display),system-ui,sans-serif;font-size:21px;line-height:1.25;letter-spacing:-.015em;font-weight:700;color:${C.NAVY};text-decoration:none;text-wrap:balance}
  .hn-pt::after{content:"";position:absolute;inset:0;z-index:1;border-radius:28px}
  .hn-pt:focus-visible{outline:none}
  .hn-pt:focus-visible::after{outline:3px solid ${C.BLUE};outline-offset:2px}
  .hn-pchips{position:relative;z-index:2;display:flex;flex-wrap:wrap;gap:6px}
  .hn-pchip{padding:4px 11px;border-radius:999px;background:${C.TINT};border:1px solid ${C.LINE};font-size:12.5px;font-weight:600;color:${C.SOFT};text-decoration:none;transition:border-color .2s,color .2s}
  .hn-pchip:hover{border-color:var(--ac);color:${C.NAVY}}
  .hn-pchip:focus-visible{outline:3px solid ${C.BLUE};outline-offset:2px}
  .hn-pc{display:inline-flex;align-items:center;gap:10px;margin-top:auto;padding-top:6px;font-size:15px;font-weight:700;color:var(--ac)}
  .hn-pc svg{transition:transform .2s}
  .hn-path:hover .hn-pc svg{transform:translateX(3px)}
  @media (max-width:1100px){.hn-path{grid-template-columns:240px minmax(0,1fr)}}
  @media (max-width:560px){
    .hn-path{grid-template-columns:1fr}
    .hn-pph{min-height:210px}
    .hn-pa:nth-child(3){display:none}
    .hn-pb{padding:20px 20px 22px}
  }
  @media (prefers-reduced-motion:reduce){.hn-path,.hn-pc svg{transition:none}.hn-pa{animation:none}}
`;
