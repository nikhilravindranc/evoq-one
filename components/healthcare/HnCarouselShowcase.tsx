"use client";

import { useState, type KeyboardEvent, type ReactNode } from "react";
import { C } from "./hcData";

/* The tab-and-panel UI: all the tabs in one row inside a pill bar, and under it one full width panel with the app screen on a light gradient (no photo,
   no text beside it: the screen is the content, shown whole and never cropped; the panel is as tall as the chosen screen). Arrow keys move between tabs. On a narrow screen the row of tabs scrolls sideways. Used by the feature
   section (Calendar, follow ups, campaigns and reports for your team). */

export type CarouselItem = { tab: string; icon: (size: number) => ReactNode; screen: () => ReactNode };

export function HnCarouselShowcase({ id, ariaLabel, head, items }: { id: string; ariaLabel: string; head: ReactNode; items: CarouselItem[] }) {
  const [tab, setTab] = useState(0);

  const go = (n: number) => {
    setTab(n);
    const el = document.getElementById(`${id}-tab-${n}`);
    el?.focus();
    el?.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" });
  };
  const onKey = (e: KeyboardEvent) => {
    const k = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : e.key === "Home" ? -99 : e.key === "End" ? 99 : 0;
    if (!k) return;
    e.preventDefault();
    go(k === -99 ? 0 : k === 99 ? items.length - 1 : (tab + k + items.length) % items.length);
  };

  return (
    <section id={id} className="hn-sec scroll-mt-24" style={{ background: "#fff" }}>
      <style>{css}</style>
      <div className="hn-wrap">
        {head}
        <div className="ht-bar">
          <div className="ht-tabs" role="tablist" aria-label={ariaLabel} onKeyDown={onKey}>
            {items.map((d, n) => (
              <button key={d.tab} type="button" role="tab" id={`${id}-tab-${n}`} aria-selected={n === tab} aria-controls={`${id}-panel`} tabIndex={n === tab ? 0 : -1}
                className={`ht-tab${n === tab ? " on" : ""}`} onClick={() => setTab(n)}>
                {d.icon(18)}{d.tab}
              </button>
            ))}
          </div>
        </div>
        <div className="ht-panel" id={`${id}-panel`} role="tabpanel" aria-labelledby={`${id}-tab-${tab}`}>
          <div className="ht-screen" key={items[tab].tab}>{items[tab].screen()}</div>
        </div>
      </div>
    </section>
  );
}

const css = `
  .ht-bar{margin-top:36px;padding:6px;border-radius:22px;background:#fff;border:1px solid ${C.LINE};box-shadow:0 14px 34px -26px rgba(16,42,67,.35);overflow:hidden}
  .ht-tabs{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none}
  .ht-tabs::-webkit-scrollbar{display:none}
  .ht-tab{flex:1 0 auto;display:inline-flex;align-items:center;justify-content:center;gap:8px;padding:12px 16px;border-radius:16px;border:0;background:transparent;font-family:inherit;font-size:15px;font-weight:600;color:${C.SOFT};cursor:pointer;white-space:nowrap;transition:background .2s,color .2s}
  .ht-tab:hover{background:${C.TINT};color:${C.NAVY}}
  .ht-tab.on{background:${C.BLUE};color:#fff}
  .ht-tab:focus-visible{outline:3px solid ${C.BLUE};outline-offset:2px}
  .ht-panel{margin-top:22px;border-radius:32px;padding:44px 40px;overflow:hidden;background:linear-gradient(160deg,#F4F8FD 0%,#E6F0FD 55%,#DDF1F0 100%);border:1px solid rgba(16,42,67,.06)}
  .ht-screen{width:100%;max-width:980px;margin:0 auto;animation:htIn .3s ease both}
  @keyframes htIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
  /* inside the panel each screen shows its essentials, so the panel stays short */
  .ht-screen .sk-card.second{display:none}
  .ht-screen .sk-filters,.ht-screen .sk-tabs,.ht-screen .sk-stats,.ht-screen .sk-figs small,.ht-screen .sk-head small,.ht-screen .sk-qs .sk-sub{display:none}
  .ht-screen .sk-qs .sk-q:nth-of-type(n+2){display:none}
  .ht-screen .sk-rows li:nth-child(n+4),.ht-screen .sk-inv li:nth-child(n+4){display:none}
  .ht-screen .sk-more{display:none}
  @media (max-width:1260px){.ht-tab{padding:11px 9px;gap:6px;font-size:14px}.ht-tabs{gap:2px}}
  @media (max-width:1150px){.ht-tab svg{display:none}}
  @media (max-width:1100px){.ht-tab{padding:11px 12px;font-size:14.5px}.ht-panel{padding:32px 24px}}
  @media (max-width:640px){.ht-bar{border-radius:18px}.ht-tab{padding:10px 14px;font-size:14px;border-radius:13px}.ht-panel{padding:18px 12px;border-radius:24px}}
  @media (prefers-reduced-motion:reduce){.ht-screen{animation:none}.ht-tab{transition:none}}
`;
