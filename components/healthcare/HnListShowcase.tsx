"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { T, SURFACE } from "./hnTheme";

/* The list-and-screen UI: a vertical list on the left (the chosen item opens its description) and its app screen on the right with two floating cards.
   The items play one after the other, a few seconds each; the cycle waits while the section is off screen or the visitor is pointing at it.
   Used by the Solutions section. An outcome card elsewhere on the page can select an item (data-solutions) and mark the others as related. */

export type ListItem = { tab: string; desc: string; icon: ReactNode; chip: string; card?: { face?: string; t: string; s: string }; tag?: string; screen: () => ReactNode };

export function HnListShowcase({ id, ariaLabel, head, items, deepLast = false, outcomes = false, compact = false }: { id: string; ariaLabel: string; head: ReactNode; items: ListItem[]; deepLast?: boolean; outcomes?: boolean; compact?: boolean }) {
  const [n, setN] = useState(0);
  const [rel, setRel] = useState<number[]>([]);
  const [hold, setHold] = useState(false);
  const [seen, setSeen] = useState(false);
  const list = useRef<HTMLDivElement>(null);
  const sec = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sec.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // an outcome card selects the first item behind it and marks the others as related
  useEffect(() => {
    if (!outcomes) return;
    const onClick = (e: MouseEvent) => {
      const el = (e.target as HTMLElement).closest("[data-solutions]");
      if (!el) return;
      const idx = (el.getAttribute("data-solutions") || "").split(",").map(Number).filter((k) => k >= 0 && k < items.length);
      if (!idx.length) return;
      setRel(idx);
      setN(idx[0]);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [outcomes, items.length]);

  const f = items[n];
  const deep = deepLast && n === items.length - 1;

  function pick(i: number) {
    setN(i);
    const el = list.current?.children[i] as HTMLElement | undefined;
    const box = list.current;
    if (el && box && box.scrollWidth > box.clientWidth) box.scrollTo({ left: el.offsetLeft - 12, behavior: "smooth" });
  }
  function onKey(e: KeyboardEvent) {
    const k = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" ? -1 : e.key === "Home" ? -99 : e.key === "End" ? 99 : 0;
    if (!k) return;
    e.preventDefault();
    const next = k === -99 ? 0 : k === 99 ? items.length - 1 : (n + k + items.length) % items.length;
    setRel([]);
    pick(next);
    (list.current?.children[next] as HTMLElement | undefined)?.focus();
  }

  return (
    <section id={id} ref={sec} className="hn-sec scroll-mt-24" style={{ background: "#fff" }}>
      <style>{css}</style>
      <div className="hn-wrap">
        {head}
        <div className="hx-rule" />
        <div className={`hx-grid${compact ? " hx-compact" : ""}${hold || !seen ? " hold" : ""}`} onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)} onFocus={() => setHold(true)} onBlur={() => setHold(false)}>
          <div className="hx-list" role="tablist" aria-orientation="vertical" aria-label={ariaLabel} ref={list} onKeyDown={onKey}>
            {items.map((x, i) => (
              <button key={x.tab} type="button" role="tab" id={`${id}-tab-${i}`} aria-selected={i === n} aria-controls={`${id}-panel`} tabIndex={i === n ? 0 : -1} className={`${i === n ? "on" : ""}${rel.includes(i) && i !== n ? " rel" : ""}`} onClick={() => { setRel([]); pick(i); }}>
                <span className="ic">{x.icon}</span>
                <span className="tx"><b>{x.tab}</b>{x.tag ? <em className="tg">{x.tag}</em> : null}{i === n ? <small>{x.desc}</small> : null}</span>
                {i === n ? <span className="bar" aria-hidden="true"><i key={n} onAnimationEnd={() => pick((n + 1) % items.length)} /></span> : null}
              </button>
            ))}
          </div>
          <p className="hx-mob" aria-hidden="true">{f.desc}</p>
          <div className={`hx-vis${deep ? " deep" : ""}`} id={`${id}-panel`} role="tabpanel" aria-labelledby={`${id}-tab-${n}`} key={f.tab}>
            <span className="hx-gridbg" aria-hidden="true" />
            <div className="hx-screen">{f.screen()}</div>
            <div className="hx-fl g1"><span>{f.chip}</span></div>
            {f.card ? <div className="hx-fl g2">{f.card.face ? <Image src={`/healthcare/avatars/${f.card.face}.jpg`} alt="" width={30} height={30} className="hx-face" /> : null}<span><b>{f.card.t}</b><small>{f.card.s}</small></span></div> : null}
          </div>
        </div>
      </div>
    </section>
  );
}

const css = `
  .hx-rule{height:0;border-top:2px dotted #D6DEE4;margin:28px 0 30px}
  .hx-grid{display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.4fr);gap:36px;align-items:stretch}
  .hx-list{display:grid;align-content:start;gap:6px}
  .hx-list button{position:relative;overflow:hidden;display:flex;gap:14px;align-items:flex-start;width:100%;padding:14px 16px;border:0;border-radius:16px;background:transparent;font-family:inherit;text-align:left;cursor:pointer;color:${T.soft};transition:background .2s}
  .hx-list button:hover{background:#F6F9FB}
  .hx-list button.rel{box-shadow:inset 0 0 0 1px ${T.blue}}
  .hx-list button.on{background:#F1F5F7;color:${T.navy};box-shadow:0 1px 0 rgba(16,42,67,.06),inset 0 0 0 1px rgba(16,42,67,.05)}
  .hx-list button:focus-visible{outline:3px solid ${T.blue};outline-offset:2px}
  .hx-list .ic{display:grid;place-items:center;width:34px;height:34px;border-radius:10px;flex:none;color:${T.slate}}
  .hx-list .on .ic{background:#fff;color:${T.blue};box-shadow:0 4px 12px -6px rgba(16,42,67,.4)}
  .hx-list .tx{display:grid;gap:6px;padding-top:6px}.hx-list b{font-size:16px;font-weight:600}.hx-list .tg{justify-self:start;font-style:normal;font-size:12px;font-weight:600;color:#1E7B47}.hx-list small{font-size:14px;line-height:1.55;color:${T.soft}}
  .hx-list .bar{position:absolute;left:16px;right:16px;bottom:0;height:3px;border-radius:3px;background:rgba(32,100,182,.14);overflow:hidden}
  .hx-list .bar i{display:block;width:100%;height:100%;background:${T.blue};transform:scaleX(0);transform-origin:left;animation:hxFill 6s linear forwards}
  .hx-grid.hold .bar i{animation-play-state:paused}
  @keyframes hxFill{to{transform:scaleX(1)}}
  .hx-mob{display:none}
  .hx-vis{position:relative;display:grid;place-items:center;padding:76px 28px 56px;border-radius:32px;background:linear-gradient(160deg,#F1F5F7,#E8F0F6);box-shadow:inset 0 0 0 1px rgba(16,42,67,.05);overflow:hidden;transition:background .3s}
  .hx-vis.deep{background:${SURFACE.deep};box-shadow:none}
  .hx-gridbg{position:absolute;inset:0;opacity:.6;background-image:linear-gradient(rgba(16,42,67,.05) 1px,transparent 1px),linear-gradient(90deg,rgba(16,42,67,.05) 1px,transparent 1px);background-size:36px 36px}
  .hx-vis.deep .hx-gridbg{opacity:.5;background-image:linear-gradient(rgba(255,255,255,.07) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.07) 1px,transparent 1px)}
  .hx-screen{position:relative;z-index:1;width:min(100%,640px)}
  /* inside the panel each screen shows its essentials, so the section stays short */
  .hx-grid:not(.hx-compact) .hx-screen .sk-seg,.hx-grid:not(.hx-compact) .hx-screen .sk-list,.hx-grid:not(.hx-compact) .hx-screen .sk-tabs,.hx-grid:not(.hx-compact) .hx-screen .sk-figs small,.hx-grid:not(.hx-compact) .hx-screen .sk-rules+.sk-sub,.hx-grid:not(.hx-compact) .hx-screen .sk-head small{display:none}
  .hx-grid:not(.hx-compact) .hx-screen .sk-tbl tbody tr:nth-child(n+5){display:none}
  .hx-grid:not(.hx-compact) .hx-screen section[aria-label="Before this appointment"] .sk-check{display:none}
  /* compact: every screen gets the same short window, cropped at the bottom with a soft fade, so the section stays short whichever item is chosen */
  .hx-compact .hx-vis{height:470px;align-items:start;padding:70px 28px 0}
  .hx-compact .hx-screen{height:100%;overflow:hidden;-webkit-mask-image:linear-gradient(#000 80%,transparent);mask-image:linear-gradient(#000 80%,transparent)}
  .hx-fl{position:absolute;z-index:2;display:flex;align-items:center;gap:10px;padding:10px 14px;border-radius:16px;background:rgba(255,255,255,.94);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);box-shadow:0 14px 34px rgba(16,42,67,.2),inset 0 0 0 1px rgba(255,255,255,.8);font-size:13px;color:${T.slate}}
  .hx-fl span{display:grid}.hx-fl b{font-size:13.5px;color:${T.navy}}.hx-fl small{font-size:12px;color:${T.soft}}
  .hx-fl.g1{left:18px;top:18px;max-width:270px;line-height:1.35}
  .hx-fl.g2{right:18px;bottom:18px}
  .hx-face{border-radius:50%;object-fit:cover;flex:none}
  @media (prefers-reduced-motion:no-preference){.hx-screen{animation:hxIn .3s ease both}@keyframes hxIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}}
  @media (prefers-reduced-motion:reduce){.hx-list .bar i{animation:none;transform:scaleX(1)}}
  @media (max-width:1000px){
    .hx-grid{grid-template-columns:1fr;gap:18px}
    .hx-list{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none;padding:2px 2px 6px}
    .hx-list::-webkit-scrollbar{display:none}
    .hx-list button{flex:none;width:auto;align-items:center;padding:10px 16px 12px 10px;border-radius:999px;background:#F6F9FB}
    .hx-list .bar{left:14px;right:14px;bottom:3px}
    .hx-list .tx{padding-top:0}.hx-list .tx small{display:none}
    .hx-mob{display:block;margin:0;font-size:15.5px;line-height:1.6;color:${T.slate}}
    .hx-vis{padding:72px 12px 52px;border-radius:26px}
    .hx-compact .hx-vis{height:420px;padding:66px 12px 0}
    .hx-fl.g1{left:10px;top:10px;max-width:220px}.hx-fl.g2{right:10px;bottom:10px}
  }
`;
