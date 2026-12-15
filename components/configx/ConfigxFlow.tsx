"use client";
/* eslint-disable @next/next/no-img-element */

import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type ReactNode } from "react";
import { FLOW, NEUTRAL } from "./configxData";
import { ICON } from "./configxIcons";
import { ARROW, Glyph, useStill } from "./configxUi";

/* From configuration to outcomes: a timeline of five steps; the chosen step shows its app window (product rules, configure, visualize, quote, order). */

/* The five app windows under the steps. They are drawn here at full size, with sample product data, so the text stays readable. */

const IMG = (i: number) => FLOW.angles[i];
const DWELL = 6000;
const still = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const d = (s: number) => ({ ["--d" as string]: `${s}s` }) as CSSProperties;

/* A figure that counts up to its value (a price, a total). With reduced motion it shows the value at once. */
function CountUp({ from, to, delay = 0, ms = 1200 }: { from: number; to: number; delay?: number; ms?: number }) {
  const [v, setV] = useState(() => (still() ? to : from));
  useEffect(() => {
    if (still()) return;
    let raf = 0;
    const t = window.setTimeout(() => {
      let t0 = 0;
      const tick = (now: number) => {
        if (!t0) t0 = now;
        const p = Math.min(1, (now - t0) / ms);
        setV(Math.round(from + (to - from) * (1 - Math.pow(1 - p, 3))));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, delay);
    return () => { window.clearTimeout(t); cancelAnimationFrame(raf); };
  }, [from, to, delay, ms]);
  return <>${v.toLocaleString("en-US")}</>;
}
const Chev = () => <s className="cf-w-chev" />;

function Win({ title, k, children }: { title: string; k: string; children: ReactNode }) {
  return (
    <div className="cf-win">
      <div className="cf-win-bar"><i /><i /><i /><span>{title}</span></div>
      <div className={`cf-win-b ${k}`}>{children}</div>
    </div>
  );
}

function Define() {
  const nav = ["Options", "Dependencies", "Constraints", "Pricing rules", "Validations"];
  const rows = [
    ["Model", "Standard, Pro Series, Max", "Required"],
    ["Size", "Small, Medium, Large", "Depends on Model"],
    ["Color", "Black, Gray, Sand, White", "One per product"],
    ["Add-ons", "Cover, Mounting kit, Extended warranty", "Up to 3 selected"],
  ];
  return (
    <Win title="Product rules" k="d">
      <div className="cf-w-side">{nav.map((t, i) => <div key={t} className={i === 0 ? "on" : undefined}><i />{t}</div>)}</div>
      <div className="cf-w-main">
        <p className="cf-w-h">Options</p>
        <div className="cf-w-tbl">
          <div className="cf-w-th"><span>Option</span><span>Values</span><span>Rule</span></div>
          {rows.map(([a1, b1, c1], i) => <div key={a1} className="cf-w-tr" style={{ ["--d" as string]: `${0.1 + i * 0.12}s`, ["--s" as string]: `${0.7 + i * 0.45}s` } as CSSProperties}><b>{a1}</b><span>{b1}</span><em>{c1}</em></div>)}
        </div>
      </div>
    </Win>
  );
}

function Configure() {
  return (
    <Win title="Configure your product" k="c">
      <div className="cf-w-main cf-w-form">
        <p className="cf-w-h">Configure your product</p>
        <div className="cf-w-f"><span>Model</span><div className="cf-w-sel an-p" style={d(0.3)}>Pro Series<Chev /></div></div>
        <div className="cf-w-f"><span>Size</span><div className="cf-w-sel an-p" style={d(0.8)}>Medium<Chev /></div></div>
        <div className="cf-w-f"><span>Color</span><div className="cf-w-sw">{["#1C1A15", "#C9C6C0", "#B4A896", "#EFEDE8"].map((c, i) => <i key={c} className={i === 1 ? "on" : i === 0 ? "was" : undefined} style={{ background: c }} />)}</div></div>
        <div className="cf-w-f"><span>Add-ons</span><div className="cf-w-sel an-p" style={d(1.6)}>2 selected<Chev /></div></div>
        <div className="cf-w-btn an-p" style={d(2.3)}>Next step<Glyph d={ARROW} size={12} fill="#1C1A15" /></div>
      </div>
      <div className="cf-w-pv">
        <div className="cf-w-im"><img src={IMG(0)} alt="" loading="lazy" /></div>
        <div className="cf-w-price"><small>Price</small><b><CountUp from={12500} to={16000} delay={300} ms={1900} /></b></div>
      </div>
    </Win>
  );
}

function Visualize() {
  const [mode, setMode] = useState(still() ? 1 : 0);
  const [i, setI] = useState(0);
  /* 2D, then 3D, then the four views in turn; with reduced motion it rests on 3D */
  useEffect(() => {
    if (still()) return;
    const timers = [window.setTimeout(() => setMode(1), 600)];
    [1, 2, 3, 0].forEach((v, k) => timers.push(window.setTimeout(() => setI(v), 1500 + k * 1000)));
    return () => timers.forEach(window.clearTimeout);
  }, []);
  return (
    <Win title="Product view" k="v">
      <div className="cf-w-main cf-w-view">
        <div className="cf-w-modes">{["2D", "3D", "AR"].map((m, k) => <span key={m} className={k === mode ? "on" : undefined}>{m}</span>)}</div>
        <div className="cf-w-big"><img key={i} className="cf-fade" src={IMG(i)} alt="" loading="lazy" /></div>
      </div>
      <div className="cf-w-ths">{[0, 1, 2, 3].map((k) => <div key={k} className={`cf-w-th2${k === i ? " on" : ""}`}><img src={IMG(k)} alt="" loading="lazy" /></div>)}</div>
    </Win>
  );
}

function Quote() {
  const lines = [["Pro Series, Medium, Gray", "$12,500"], ["Selected options", "$3,200"], ["Accessories", "$1,800"], ["Discount", "-$1,500"]];
  return (
    <Win title="Quote summary" k="q">
      <div className="cf-w-main cf-w-quote">
        <p className="cf-w-h">Quote summary</p>
        <p className="cf-w-for">Prepared for Apex Machinery</p>
        <div className="cf-w-lines">
          {lines.map(([a1, b1], i) => <div key={a1} className="an" style={d(0.1 + i * 0.2)}><span>{a1}</span><span>{b1}</span></div>)}
          <div className="tot an" style={d(1)}><span>Total</span><span><CountUp from={0} to={16000} delay={1000} ms={1100} /></span></div>
        </div>
      </div>
      <div className="cf-w-side2">
        <div className="cf-w-note an" style={d(1.5)}><small>Discount</small><b>Within your pricing rules</b></div>
        <div className="cf-w-btn o">Save quote</div>
        <div className="cf-w-btn an-p" style={d(2.2)}>Generate quote<Glyph d={ARROW} size={12} fill="#1C1A15" /></div>
      </div>
    </Win>
  );
}

function Order() {
  const rows = ["Order details", "Delivery & installation", "Support & warranty"];
  return (
    <Win title="Cart" k="o">
      <div className="cf-w-main cf-w-cart">
        <div className="cf-w-item an" style={d(0.15)}>
          <div className="cf-w-im sm"><img src={IMG(0)} alt="" loading="lazy" /></div>
          <div><b>Pro Series</b><small>Medium | Gray</small><small>2 add-ons</small></div>
          <strong>$16,000</strong>
        </div>
        <div className="cf-w-sub an" style={d(0.4)}><span>Subtotal</span><b>$16,000</b></div>
        <div className="cf-w-btn an-press" style={d(1)}>Add to cart<Glyph d={ARROW} size={12} fill="#1C1A15" /></div>
      </div>
      <div className="cf-w-side2">
        {rows.map((t, i) => <div key={t} className="cf-w-line an-s" style={d(1.5 + i * 0.18)}><i />{t}<Chev /></div>)}
      </div>
    </Win>
  );
}

const MOCKS = [Define, Configure, Visualize, Quote, Order];

export function ConfigxFlow() {
  const f = FLOW;
  const [n, setN] = useState(0);
  const [auto, setAuto] = useState(true);
  const [hold, setHold] = useState(false);
  const [seen, setSeen] = useState(false);
  const calm = useStill();
  const row = useRef<HTMLDivElement>(null);
  const sec = useRef<HTMLElement>(null);
  const left = useRef(DWELL);
  const since = useRef(0);
  const Mock = MOCKS[n];

  useEffect(() => {
    const el = sec.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  /* The steps move on by themselves, a few seconds each, while the section is on screen and nobody is pointing at it. A click on a step hands control to the visitor. */
  const running = auto && seen && !hold && !calm;
  useEffect(() => { left.current = DWELL; }, [n]);
  useEffect(() => {
    if (!running) return;
    since.current = performance.now();
    const t = window.setTimeout(() => setN((i) => (i + 1) % f.steps.length), left.current);
    return () => { window.clearTimeout(t); left.current = Math.max(0, left.current - (performance.now() - since.current)); };
  }, [running, n, f.steps.length]);

  const onKey = (e: KeyboardEvent) => {
    const k = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : e.key === "Home" ? -99 : e.key === "End" ? 99 : 0;
    if (!k) return;
    e.preventDefault();
    const next = k === -99 ? 0 : k === 99 ? f.steps.length - 1 : (n + k + f.steps.length) % f.steps.length;
    setN(next);
    (row.current?.children[next] as HTMLElement | undefined)?.focus();
  };

  return (
    <section className="cf-flow" ref={sec}>
      <div className="cf-wrap">
        <div className="cf-flow-head">
          <div className="l">
            <div className="cf-eye"><i /><span>{f.eyebrow}</span></div>
            <h2>{f.title}<span className="cf-hl">.</span></h2>
            <p>{f.lead}</p>
          </div>
        </div>

        <div className="cf-stp" onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)} onFocus={() => setHold(true)} onBlur={() => setHold(false)}>
          <div className="cf-st" role="tablist" aria-label="From product logic to purchase" ref={row} onKeyDown={onKey} style={{ ["--i" as string]: n }}>
            {f.steps.map((s, i) => (
              <button key={s.title} type="button" role="tab" id={`cf-st-${i}`} aria-selected={i === n} aria-controls="cf-st-panel" tabIndex={i === n ? 0 : -1} className={i === n ? "on" : undefined} onClick={() => { setAuto(false); setN(i); }}>
                <em>{String(i + 1).padStart(2, "0")}</em>
                <span className="cf-st-t"><b>{s.title}</b><span className="cf-who">{s.who}</span><small>{s.text}</small></span>
              </button>
            ))}
            {auto && !calm && n < f.steps.length - 1 ? <span className="cf-st-prog" key={n} aria-hidden="true" style={{ animationDuration: `${DWELL}ms`, animationPlayState: running ? "running" : "paused" }} /> : null}
          </div>
          <div className="cf-st-panel" id="cf-st-panel" role="tabpanel" aria-labelledby={`cf-st-${n}`}>
            <div className="cf-st-tx">
              <span className="cf-who">{f.steps[n].who}</span>
              <h3>{f.steps[n].title}</h3>
              <p>{f.steps[n].text}</p>
            </div>
            <div className="cf-stage" aria-hidden="true" key={n}><Mock /></div>
          </div>
        </div>

        <div className="cf-int-l"><span>{f.integrationsLabel}</span></div>
        <div className="cf-ints">
          {f.integrations.map((x) => (
            <span key={x.label} className="cf-int"><Glyph d={ICON[x.icon]} fill={NEUTRAL.ink} />{x.label}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
