import Image from "next/image";
import { Eyebrow } from "./shared";
import { CTX, CtxCard, Outcome } from "./AgentContextStage";

/* "EVI context". Static layout, no scroll effect: six context cards around the EVI symbol, with the plan EVI
   prepares below. Every card follows the same sample job (ticket 4821, a unit not cooling). */

export function SectionWorkContext() {
  const left = CTX.slice(0, 3);
  const right = CTX.slice(3);
  return (
    <section className="s-wc s-wcs">
      <div className="wc-inner">
        <div className="wc-head">
          <div>
            <Eyebrow>EVI context</Eyebrow>
            <h2 className="evoq-h2 wc-h2">EVI gathers the context. <span className="accent">You approve the plan.</span></h2>
          </div>
          <div className="wc-lead">
            <p>Before EVI prepares anything, it brings together the records, documents, recent activity and instructions that apply to the task, within what you are permitted to access. You decide how much it does without asking.</p>
            <a href="/products/ai" className="wc-btn">Explore EVI <svg width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg></a>
          </div>
        </div>

        <div className="wcs-stage">
          <div className="wcs-col">{left.map((c) => <CtxCard key={c.key} c={c} />)}</div>
          <div className="wcs-mark">
            <span className="wcs-glow" aria-hidden="true" />
            <Image src="/ai/evi-symbol.png" alt="EVI" width={200} height={200} className="wcs-symbol" />
            <span className="wc-state b3">Ready for review</span>
          </div>
          <div className="wcs-col">{right.map((c) => <CtxCard key={c.key} c={c} />)}</div>
        </div>

        <div className="wcs-out"><Outcome wide /></div>
      </div>
    </section>
  );
}
