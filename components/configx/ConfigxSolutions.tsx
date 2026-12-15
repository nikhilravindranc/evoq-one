"use client";
/* eslint-disable @next/next/no-img-element */

import { useRef, useState, type KeyboardEvent } from "react";
import { SOLUTIONS } from "./configxData";
import { ARROW, Eyebrow, Glyph } from "./configxUi";

/* The Solution: a list of the six solutions on the left (the chosen one opens its text) and its picture on a panel on the right. */

export function ConfigxSolutions() {
  const s = SOLUTIONS;
  const [n, setN] = useState(0);
  const [vw, setVw] = useState(1);   // the chosen view of Visualization: 2D, 3D or AR
  const list = useRef<HTMLDivElement>(null);
  const c = s.cards[n];
  const shown = c.views ? c.views[vw] : { img: c.img, alt: c.title, label: "" };

  const onKey = (e: KeyboardEvent) => {
    const k = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" ? -1 : e.key === "Home" ? -99 : e.key === "End" ? 99 : 0;
    if (!k) return;
    e.preventDefault();
    const next = k === -99 ? 0 : k === 99 ? s.cards.length - 1 : (n + k + s.cards.length) % s.cards.length;
    setN(next);
    (list.current?.children[next] as HTMLElement | undefined)?.focus();
  };

  return (
    <section id="solution" className="cf-sol">
      <div className="cf-wrap">
        <div className="cf-sol-head">
          <Eyebrow>{s.eyebrow}</Eyebrow>
          <h2>{s.title[0]}<span className="cf-hl">{s.title[1]}</span></h2>
          <p className="cf-lead">{s.lead}</p>
        </div>
        <div className="cf-sl">
          <div className="cf-sl-list" role="tablist" aria-orientation="vertical" aria-label="Solutions" ref={list} onKeyDown={onKey}>
            {s.cards.map((x, i) => (
              <button key={x.title} type="button" role="tab" id={`cf-sol-${i}`} aria-selected={i === n} aria-controls="cf-sol-panel" tabIndex={i === n ? 0 : -1} className={i === n ? "on" : undefined} onClick={() => { setN(i); setVw(1); }}>
                <em>{String(i + 1).padStart(2, "0")}</em>
                <span className="cf-sl-tx">
                  <b>{x.title}</b>
                  {i === n ? (
                    <>
                      <strong>{x.subtitle}</strong>
                      <small>{x.text}</small>
                      <span className="cf-tags">{x.tags.map((g, k) => <span key={g} className={k === 0 ? "first" : undefined}>{g}</span>)}</span>
                    </>
                  ) : null}
                </span>
                {i !== n ? <Glyph d={ARROW} size={14} fill="currentColor" /> : null}
              </button>
            ))}
          </div>
          <div className="cf-sl-vis" id="cf-sol-panel" role="tabpanel" aria-labelledby={`cf-sol-${n}`}>
            <span className="cf-ring a" aria-hidden="true" /><span className="cf-ring b" aria-hidden="true" />
            <svg className="cf-dotgrid" width="56" height="40" viewBox="0 0 56 40" aria-hidden="true">{[0, 1, 2, 3].map((r) => [0, 1, 2, 3, 4].map((k) => <circle key={`${r}${k}`} cx={4 + k * 12} cy={4 + r * 12} r="1.6" fill="#1C1A15" />))}</svg>
            <img key={shown.img} src={shown.img} alt={shown.alt || c.title} />
            {c.views ? (
              <div className="cf-vws" role="group" aria-label="View">
                {c.views.map((x, k) => <button key={x.label} type="button" aria-pressed={k === vw} className={k === vw ? "on" : undefined} onClick={() => setVw(k)}>{x.label}</button>)}
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
