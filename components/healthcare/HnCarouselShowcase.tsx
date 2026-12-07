"use client";

import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { Ico } from "./HnIcons";
import { SURFACE } from "./hnTheme";
import { C } from "./hcData";

/* The tab-and-card UI: a row of tabs, and below it one wide card per item in a row that slides sideways. Each card pairs the text and points with an
   app screen on a photograph backdrop. Used by the feature section (Calendar, follow ups, campaigns and reports for your team). */

export type CarouselItem = { tab: string; icon: (size: number) => ReactNode; line: string; points: string[]; screen: () => ReactNode };

export function HnCarouselShowcase({ id, ariaLabel, head, items, backdrops }: { id: string; ariaLabel: string; head: ReactNode; items: CarouselItem[]; backdrops: { src: string }[] }) {
  const [tab, setTab] = useState(0);
  const track = useRef<HTMLDivElement>(null);
  const cards = useRef<(HTMLDivElement | null)[]>([]);
  const lock = useRef(0);

  const goTo = useCallback((n: number, instant = false) => {
    setTab(n);
    const t = track.current;
    const c = cards.current[n];
    if (!t || !c) return;
    lock.current = Date.now() + 900;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pad = parseFloat(getComputedStyle(t).paddingLeft) || 0;
    t.style.scrollSnapType = "none"; // snapping is off for the slide so the browser does not re-aim it
    t.scrollTo({ left: c.offsetLeft - t.offsetLeft - pad, behavior: calm || instant ? "auto" : "smooth" });
    window.setTimeout(() => { t.style.scrollSnapType = ""; }, 850);
  }, []);

  // swiping or scrolling the row updates the tab
  useEffect(() => {
    const t = track.current;
    if (!t) return;
    let raf = 0;
    const onScroll = () => {
      if (Date.now() < lock.current) return;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        let best = 0, d = Infinity;
        const pad = parseFloat(getComputedStyle(t).paddingLeft) || 0;
        cards.current.forEach((c, i) => {
          if (!c) return;
          const k = Math.abs(c.offsetLeft - t.offsetLeft - pad - t.scrollLeft);
          if (k < d) { d = k; best = i; }
        });
        setTab(best);
      });
    };
    t.addEventListener("scroll", onScroll, { passive: true });
    return () => { t.removeEventListener("scroll", onScroll); cancelAnimationFrame(raf); };
  }, []);

  const onKey = (e: KeyboardEvent) => {
    const k = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
    if (!k) return;
    e.preventDefault();
    const n = (tab + k + items.length) % items.length;
    goTo(n);
    (e.currentTarget.querySelectorAll("button")[n] as HTMLElement | undefined)?.focus();
  };

  return (
    <section id={id} className="hn-sec scroll-mt-24" style={{ background: "#fff" }}>
      <style>{css}</style>
      <div className="hn-wrap">
        {head}
        <div className="ht-tabs" role="tablist" aria-label={ariaLabel} onKeyDown={onKey}>
          {items.map((d, n) => (
            <button key={d.tab} type="button" role="tab" id={`${id}-tab-${n}`} aria-selected={n === tab} aria-controls={`${id}-card-${n}`} tabIndex={n === tab ? 0 : -1}
              className={`ht-tab${n === tab ? " on" : ""}`} onClick={() => goTo(n)}>
              {d.icon(20)}{d.tab}
            </button>
          ))}
        </div>
      </div>
      <div className="ht-stage">
        <button type="button" className="ht-arrow prev" aria-label="Previous" onClick={() => goTo(Math.max(tab - 1, 0))} disabled={tab === 0}><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg></button>
        <button type="button" className="ht-arrow next" aria-label="Next" onClick={() => goTo(Math.min(tab + 1, items.length - 1))} disabled={tab === items.length - 1}><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg></button>
        <div className="ht-track" ref={track}>
          {items.map((d, n) => (
            <div key={d.tab} id={`${id}-card-${n}`} role="tabpanel" aria-labelledby={`${id}-tab-${n}`} ref={(el) => { cards.current[n] = el; }} className={`ht-card${n === tab ? " on" : ""}`}>
              <div className="ht-text">
                <div className="ht-title"><span>{d.icon(22)}</span><h3>{d.tab}</h3></div>
                <p className="ht-line">{d.line}</p>
                <ul>{d.points.map((p) => <li key={p}><span><Ico n="tick" size={14} sw={3} /></span>{p}</li>)}</ul>
              </div>
              <div className="ht-vis" style={{ backgroundImage: `url(${backdrops[n % backdrops.length].src})` }}>
                <span className="ht-scrim" aria-hidden="true" />
                <div className="ht-screen">{d.screen()}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const css = `
  .ht-stage{position:relative;--pad:max(24px, calc((100% - 1300px) / 2 + 24px));--cw:min(1240px, calc((100% - 2 * var(--pad)) * .92))}
  .ht-arrow{position:absolute;z-index:5;top:50%;display:grid;place-items:center;width:46px;height:46px;margin-top:-23px;border-radius:50%;border:0;background:#fff;color:${C.NAVY};cursor:pointer;box-shadow:0 12px 30px rgba(16,42,67,.28),0 0 0 1px rgba(16,42,67,.06);transition:background .2s,color .2s,opacity .2s,transform .2s}
  .ht-arrow:hover:not(:disabled){background:${C.BLUE};color:#fff;transform:scale(1.06)}
  .ht-arrow:disabled{opacity:0;pointer-events:none}
  .ht-arrow:focus-visible{outline:3px solid ${C.BLUE};outline-offset:3px}
  /* both arrows sit inside the active card, one at each end */
  .ht-arrow.prev{left:calc(var(--pad) + 8px)}
  .ht-arrow.next{left:calc(var(--pad) + var(--cw) - 54px)}
  .ht-tabs{display:flex;flex-wrap:wrap;gap:10px;margin-top:36px}
  .ht-tab{display:inline-flex;align-items:center;gap:10px;padding:11px 20px;border-radius:16px;border:1px solid ${C.LINE};background:#fff;font-family:inherit;font-size:15.5px;font-weight:600;color:${C.SOFT};cursor:pointer;white-space:nowrap;transition:background .2s,color .2s,border-color .2s}
  .ht-tab:hover{background:${C.TINT};color:${C.NAVY}}
  .ht-tab.on{background:#E6F0FD;border-color:${C.BLUE};color:${C.NAVY}}
  .ht-tab.on svg{color:${C.BLUE}}
  .ht-tab:focus-visible{outline:3px solid ${C.BLUE};outline-offset:2px}
  .ht-tab.rel{border-color:${C.BLUE};background:${C.TINT}}
  .ht-tab.rel::after{content:"";width:7px;height:7px;border-radius:50%;background:${C.BLUE}}

  .ht-track{display:flex;gap:20px;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;margin-top:24px;padding:6px max(24px, calc((100% - 1300px) / 2 + 24px)) 24px;scroll-padding-left:max(24px, calc((100% - 1300px) / 2 + 24px))}
  .ht-track::-webkit-scrollbar{display:none}
  .ht-track::after{content:"";flex:0 0 max(1px, calc(100% - min(1240px, 92%) - 20px))}
  .ht-card{flex:0 0 min(1240px, 92%);scroll-snap-align:start;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,660px);gap:48px;align-items:center;padding:28px 60px 28px 60px;border-radius:36px;background:${SURFACE.panel};border:1px solid rgba(16,42,67,.06);opacity:.5;transition:opacity .3s}
  .ht-card.on{opacity:1}
  .ht-title{display:flex;align-items:center;gap:12px}
  .ht-title > span{display:flex;align-items:center;justify-content:center;width:42px;height:42px;border-radius:13px;background:#fff;color:${C.BLUE};box-shadow:0 10px 20px -14px rgba(16,42,67,.5)}
  .ht-title h3{margin:0;font-family:var(--font-display),system-ui,sans-serif;font-weight:800;letter-spacing:-.02em;color:${C.NAVY}}
  .ht-card .ht-title h3{font-size:26px!important;line-height:1.2!important}
  .ht-text p.ht-line{margin:16px 0 0;font-size:17px;line-height:1.6;font-weight:600;color:${C.NAVY}}
  .ht-text ul{list-style:none;margin:22px 0 0;padding:0;display:grid;gap:12px}
  .ht-text li{display:flex;align-items:flex-start;gap:12px;font-size:15.5px;line-height:1.5;color:${C.INK}}
  .ht-text li > span{flex:none;display:flex;align-items:center;justify-content:center;width:22px;height:22px;margin-top:1px;border-radius:50%;background:${C.BLUE};color:#fff}
  .ht-vis{position:relative;display:grid;place-items:center;padding:22px;border-radius:26px;overflow:hidden;background-size:cover;background-position:center;isolation:isolate}
  .ht-scrim{position:absolute;inset:0;z-index:-1;background:linear-gradient(135deg,rgba(238,246,255,.28),rgba(225,242,247,.12))}
  .ht-screen{width:100%;max-width:640px;height:100%;overflow:hidden;-webkit-mask-image:linear-gradient(#000 82%,transparent);mask-image:linear-gradient(#000 82%,transparent)}
  /* every screen gets the same short window, cropped at the bottom with a soft fade, so the cards stay short whichever feature is chosen */
  .ht-vis{height:480px;align-items:start;padding-top:22px;padding-bottom:0}
  /* inside the cards each screen shows its essentials, so the five cards stay a similar height */
  .ht-screen .sk-card.second{display:none}
  .ht-screen .sk-filters,.ht-screen .sk-tabs,.ht-screen .sk-stats,.ht-screen .sk-figs small,.ht-screen .sk-head small,.ht-screen .sk-qs .sk-sub{display:none}
  .ht-screen .sk-qs .sk-q:nth-of-type(n+2){display:none}
  .ht-screen .sk-rows li:nth-child(n+4),.ht-screen .sk-inv li:nth-child(n+4){display:none}
  .ht-screen .sk-more{display:none}

  @media (max-width:1100px){.ht-vis{padding:22px 16px 0;height:440px}.ht-card{grid-template-columns:1fr;gap:24px;align-content:start;padding:28px;flex-basis:min(760px, 90%)}.ht-track::after{flex-basis:max(1px, calc(100% - min(760px, 90%) - 20px))}}
  @media (max-width:860px){
    .ht-tabs{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;margin-right:-20px;padding-right:20px}
    .ht-tabs::-webkit-scrollbar{display:none}
    .ht-tab{flex:none;padding:9px 16px;font-size:14.5px;border-radius:999px}
    .ht-track{padding-left:20px;padding-right:20px;scroll-padding-left:20px;gap:14px}
    .ht-card{flex-basis:92%;padding:22px 16px;border-radius:26px;gap:20px}
    .ht-track::after{flex-basis:max(1px, calc(100% - 92% - 14px))}
    .ht-card .ht-title h3{font-size:22px!important}
    .ht-vis{padding:16px 8px 0;border-radius:20px;height:400px}
    .ht-head{align-items:flex-start;flex-direction:column;gap:16px}
  }
  @media (max-width:860px){.ht-stage{--pad:20px;--cw:calc((100% - 40px) * .92)}.ht-arrow{width:40px;height:40px;margin-top:-20px}.ht-arrow.prev{left:calc(var(--pad) + 4px)}.ht-arrow.next{left:calc(var(--pad) + var(--cw) - 44px)}}
  @media (prefers-reduced-motion:reduce){.ht-card,.ht-tab,.ht-arrow{transition:none}}
`;

