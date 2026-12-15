/* eslint-disable @next/next/no-img-element */

import { CHALLENGE, CTA, INDUSTRIES, NEUTRAL } from "./configxData";
import { ICON } from "./configxIcons";
import { ARROW, CHECK, DemoButton, Eyebrow, Glyph } from "./configxUi";

/* Two small cards on each photo show what that person does: the sample data is the same as in the windows below. */
function MiniCards({ k }: { k: string }) {
  if (k === "sales")
    return (
      <>
        <div className="cf-mc tr">
          <small>Product variants</small>
          <span className="cf-mc-chips"><span>Standard</span><span className="on">Pro Series</span><span>Max</span></span>
        </div>
        <div className="cf-mc bl">
          <small>Prepared for Apex Machinery</small>
          <b>$16,000</b>
          <span className="cf-mc-ok"><Glyph d={CHECK} size={12} fill="#2C66AC" />Within your pricing rules</span>
        </div>
      </>
    );
  if (k === "experts")
    return (
      <>
        <div className="cf-mc tr">
          <small>Product rules</small>
          <span className="cf-mc-row">Size depends on Model</span>
          <span className="cf-mc-row">Add-ons: up to 3 selected</span>
        </div>
        <div className="cf-mc bl">
          <span className="cf-mc-no"><i>✕</i>Fan overhangs the cabinet</span>
          <span className="cf-mc-yes"><i>✓</i>Fan fits</span>
        </div>
      </>
    );
  return (
    <>
      <div className="cf-mc tr">
        <small>Your configuration</small>
        <b className="cf-mc-s">Pro Series, Medium</b>
        <span className="cf-mc-sw"><i style={{ background: "#1C1A15" }} /><i className="on" style={{ background: "#C9C6C0" }} /><i style={{ background: "#B4A896" }} /></span>
      </div>
      <div className="cf-mc bl">
        <small>Price</small>
        <b>$16,000</b>
        <span className="cf-mc-btn">Add to cart</span>
      </div>
    </>
  );
}

export function ConfigxChallenge() {
  const c = CHALLENGE;
  return (
    <section className="cf-chal">
      <div className="cf-wrap">
        <div className="cf-chal-head">
          <Eyebrow>{c.eyebrow}</Eyebrow>
          <h2>{c.title[0]}<span className="cf-hl">{c.title[1]}</span></h2>
          <p className="cf-l2">{c.text}</p>
        </div>
        <div className="cf-prob">
          {c.problems.map((p) => (
            <div key={p.who} className="cf-prob-c">
              <div className="cf-prob-ph">
                <img src={p.img} alt={p.alt} loading="lazy" style={{ objectPosition: p.pos }} />
                <MiniCards k={p.key} />
              </div>
              <div className="cf-prob-t">
                <b>{p.who}</b>
                <p>{p.text}</p>
              </div>
            </div>
          ))}
        </div>
        <a href={c.link.href} className="cf-link">{c.link.label}<Glyph d={ARROW} size={14} /></a>
      </div>
    </section>
  );
}

export function ConfigxIndustries() {
  const s = INDUSTRIES;
  return (
    <section id="industries" className="cf-ind">
      <div className="cf-wrap">
        <div className="cf-ind-head">
          <Eyebrow>{s.eyebrow}</Eyebrow>
          <h2>{s.title[0]}<span className="cf-hl">{s.title[1]}</span></h2>
          <p className="cf-lead">{s.lead}</p>
        </div>
        <div className="cf-ind-grid">
          {s.items.map((it) => (
            <div key={it.label} className="cf-tile">
              <div className="cf-tile-i"><img src={it.img} alt={it.label} loading="lazy" /></div>
              <div className="cf-tile-b">
                <div>
                  <i><Glyph d={ICON[it.icon]} size={12} fill={NEUTRAL.ink} /></i>
                  <span>{it.label}</span>
                </div>
                <Glyph d={ARROW} size={12} fill="#9CA3AF" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ConfigxCta() {
  const c = CTA;
  return (
    <section className="cf-cta">
      <div className="cf-wrap">
        <div className="cf-cta-box">
          <div className="cf-cta-copy">
            <div className="cf-eye"><i /><span>{c.eyebrow}</span></div>
            <h2>{c.title[0]}<span className="cf-hl">{c.title[1]}</span></h2>
            <p>{c.text}</p>
          </div>
          <DemoButton where="closing" label="Request a demo" />
        </div>
      </div>
    </section>
  );
}
