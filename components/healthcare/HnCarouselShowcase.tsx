"use client";

import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { C } from "./hcData";

/* The tab-and-panel UI: all the tabs in one row inside a pill bar, and under it one full width panel with the app screen on a light gradient (no photo,
   no text beside it: the screen is the content, shown whole and never cropped; the panel is as tall as the chosen screen). Arrow keys move between tabs. On a narrow screen the row of tabs scrolls sideways. Used by the feature
   section (Calendar, follow ups, campaigns and reports for your team). */

export type CarouselItem = { tab: string; icon: (size: number) => ReactNode; screen: () => ReactNode; solution?: string; line?: string };

export function HnCarouselShowcase({ id, ariaLabel, head, items, selected, onSelect, arrows = false, windowHeight }: { id: string; ariaLabel: string; head: ReactNode; items: CarouselItem[]; selected?: number; onSelect?: (n: number) => void; arrows?: boolean; windowHeight?: number }) {
  const [own, setOwn] = useState(0);
  const tab = selected ?? own;
  const setTab = onSelect ?? setOwn;
  /* with arrows, the row scrolls and a button at each end shows when there are tabs out of view */
  const row = useRef<HTMLDivElement>(null);
  const [more, setMore] = useState({ l: false, r: false });
  const measure = useCallback(() => {
    const el = row.current;
    if (!el) return;
    setMore({ l: el.scrollLeft > 4, r: el.scrollLeft + el.clientWidth < el.scrollWidth - 4 });
  }, []);
  useEffect(() => {
    if (!arrows) return;
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [arrows, measure, items.length]);
  const nudge = (d: number) => row.current?.scrollBy({ left: d * row.current.clientWidth * 0.7, behavior: "smooth" });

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
          {arrows && more.l ? <button type="button" className="ht-nav l" aria-label="Earlier features" onClick={() => nudge(-1)}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m15 6-6 6 6 6" /></svg></button> : null}
          {arrows && more.r ? <button type="button" className="ht-nav r" aria-label="More features" onClick={() => nudge(1)}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6" /></svg></button> : null}
          <div className="ht-tabs" ref={row} onScroll={arrows ? measure : undefined} role="tablist" aria-label={ariaLabel} onKeyDown={onKey}>
            {items.map((d, n) => (
              <button key={d.tab} type="button" role="tab" id={`${id}-tab-${n}`} aria-selected={n === tab} aria-controls={`${id}-panel`} tabIndex={n === tab ? 0 : -1}
                className={`ht-tab${n === tab ? " on" : ""}`} onClick={() => setTab(n)}>
                {d.icon(18)}{d.tab}
              </button>
            ))}
          </div>
        </div>
        <div className={`ht-panel${windowHeight ? " win" : ""}`} style={windowHeight ? ({ ["--win" as string]: `${windowHeight}px` }) : undefined} id={`${id}-panel`} role="tabpanel" aria-labelledby={`${id}-tab-${tab}`}>
          {items[tab].line ? <p className="ht-cap"><b>{items[tab].tab}</b>{items[tab].solution ? <em>{items[tab].solution}</em> : null}<span>{items[tab].line}</span></p> : null}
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
  .ht-bar{position:relative}
  .ht-nav{position:absolute;top:6px;bottom:6px;z-index:2;display:grid;place-items:center;width:44px;border:0;cursor:pointer;color:${C.NAVY};font-family:inherit}
  .ht-nav.l{left:6px;border-radius:16px 0 0 16px;background:linear-gradient(90deg,#fff 55%,rgba(255,255,255,0))}
  .ht-nav.r{right:6px;border-radius:0 16px 16px 0;background:linear-gradient(270deg,#fff 55%,rgba(255,255,255,0))}
  .ht-nav.l svg{margin-right:10px}.ht-nav.r svg{margin-left:10px}
  .ht-nav:hover svg{color:${C.BLUE}}.ht-nav:focus-visible{outline:3px solid ${C.BLUE};outline-offset:-3px}
  .ht-panel.win .ht-screen{height:var(--win);overflow:hidden;-webkit-mask-image:linear-gradient(#000 88%,transparent);mask-image:linear-gradient(#000 88%,transparent)}
  /* every app window in a fixed height section fills that height, so a short screen shows more of its own empty canvas instead of ending early */
  .ht-panel.win .ht-screen .sk-frame{min-height:100%;display:flex;flex-direction:column}
  .ht-panel.win .ht-screen .sk-frame>.sk-body{flex:1;align-content:start}
  .ht-tab{flex:1 0 auto;display:inline-flex;align-items:center;justify-content:center;gap:8px;padding:12px 16px;border-radius:16px;border:0;background:transparent;font-family:inherit;font-size:15px;font-weight:600;color:${C.SOFT};cursor:pointer;white-space:nowrap;transition:background .2s,color .2s}
  .ht-tab:hover{background:${C.TINT};color:${C.NAVY}}
  .ht-tab.on{background:${C.BLUE};color:#fff}
  .ht-tab:focus-visible{outline:3px solid ${C.BLUE};outline-offset:2px}
  .ht-panel{margin-top:22px;border-radius:32px;padding:44px 40px;overflow:hidden;background:linear-gradient(160deg,#F4F8FD 0%,#E6F0FD 55%,#DDF1F0 100%);border:1px solid rgba(16,42,67,.06)}
  .ht-cap{display:flex;flex-wrap:wrap;align-items:baseline;gap:4px 14px;max-width:980px;margin:0 auto 22px;font-size:15.5px;line-height:1.55;color:${C.INK}}
  .ht-cap b{font-size:17px;color:${C.NAVY}}
  .ht-cap em{font-style:normal;font-size:12.5px;font-weight:700;padding:3px 10px;border-radius:999px;background:#fff;color:${C.BLUE};box-shadow:inset 0 0 0 1px rgba(16,42,67,.08)}
  .ht-cap span{flex-basis:100%}
  .ht-screen{width:100%;max-width:980px;margin:0 auto;animation:htIn .3s ease both}
  @keyframes htIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
  /* inside the panel each screen shows its essentials, so the panel stays short */
  .ht-screen .sk-card.second{display:none}
  .ht-screen .sk-filters,.ht-screen .sk-tabs,.ht-screen .sk-stats,.ht-screen .sk-figs small,.ht-screen .sk-head small,.ht-screen .sk-qs .sk-sub{display:none}
  .ht-screen .sk-qs .sk-q:nth-of-type(n+2){display:none}
  .ht-screen .sk-rows li:nth-child(n+4),.ht-screen .sk-inv li:nth-child(n+4){display:none}
  .ht-screen .sk-more{display:none}
  @media (max-width:1100px){.ht-panel.win .ht-screen{height:calc(var(--win) + 60px)}}
  @media (max-width:1260px){.ht-tab{padding:11px 9px;gap:6px;font-size:14px}.ht-tabs{gap:2px}}
  @media (max-width:1150px){.ht-tab svg{display:none}}
  @media (max-width:1100px){.ht-tab{padding:11px 12px;font-size:14.5px}.ht-panel{padding:32px 24px}}
  @media (max-width:640px){.ht-bar{border-radius:18px}.ht-tab{padding:10px 14px;font-size:14px;border-radius:13px}.ht-panel{padding:18px 12px;border-radius:24px}}
  @media (prefers-reduced-motion:reduce){.ht-screen{animation:none}.ht-tab{transition:none}}
`;
