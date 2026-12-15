"use client";
/* eslint-disable @next/next/no-img-element */

import { useEffect, useState } from "react";
import { HERO, NEUTRAL } from "./configxData";
import { ICON } from "./configxIcons";
import { DemoButton, Eyebrow, Glyph } from "./configxUi";

export function ConfigxHero() {
  const [n, setN] = useState(0);
  const [hold, setHold] = useState(false);
  /* the slides move on by themselves, unless the visitor prefers less motion or is pointing at them */
  useEffect(() => {
    if (hold || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setTimeout(() => setN((i) => (i + 1) % HERO.slides.length), 5000);
    return () => window.clearTimeout(t);
  }, [n, hold]);
  const slide = HERO.slides[n];
  return (
    <section className="cf-hero">
      <div className="cf-wrap cf-hero-grid">
        <div>
          <Eyebrow>{HERO.eyebrow}</Eyebrow>
          <h1>{HERO.title}</h1>
          <p className="cf-hero-lead">{HERO.lead}</p>
          <div className="cf-btns">
            <DemoButton where="hero" label={HERO.primary} />
          </div>
        </div>
        <div onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)}>
          <div className="cf-slide"><img key={slide.src} src={slide.src} alt={slide.alt} /></div>
          <div className="cf-dots">
            {HERO.slides.map((s, i) => <button key={s.src} type="button" aria-label={`Show slide ${i + 1}`} aria-current={i === n} className={i === n ? "on" : ""} onClick={() => setN(i)} />)}
          </div>
        </div>
      </div>
      <div className="cf-caps">
        <div className="cf-caps-l">
          {HERO.capabilities.map((c) => (
            <div key={c.label} className="cf-cap">
              <i><Glyph d={ICON[c.icon]} size={14} fill={NEUTRAL.ink} /></i>{c.label}
            </div>
          ))}
        </div>
        <div className="cf-tag"><span>{HERO.tagline[0]}<br />{HERO.tagline[1]}</span></div>
      </div>
    </section>
  );
}
