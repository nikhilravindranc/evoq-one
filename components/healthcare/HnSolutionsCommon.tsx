import { Ico } from "./HnIcons";
import { Head } from "./HnUi";
import { COMMON_SOLUTIONS } from "./hnSolutionsData";
import { C } from "./hcData";

/* The Solutions section of the main page: the five solutions in plain words, the same for clinics and hospitals. The screens for each solution are on
   the Clinics page; the card section after this one sends visitors to their own page. The outcome cards above this section scroll here (#solutions). */

export function HnSolutionsCommon() {
  return (
    <section id="solutions" className="hn-sec scroll-mt-24" style={{ background: "#fff" }}>
      <style>{css}</style>
      <div className="hn-wrap">
        <Head title="Solutions for the patient relationship, the practice and its growth." sub="Use them together as a platform, or separately. They serve clinics and hospitals." />
        <div className="sc-grid">
          {COMMON_SOLUTIONS.map((s, i) => (
            <div key={s.tab} className={`sc-card${i >= 3 ? " wide" : ""}`}>
              <span className="sc-ic"><Ico n={s.ic} size={22} /></span>
              <h3>{s.tab}</h3>
              <p className="sc-line">{s.line}</p>
              <ul>{s.points.map((p) => <li key={p}><span><Ico n="tick" size={12} sw={3} /></span>{p}</li>)}</ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const css = `
  .sc-grid{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:20px;margin-top:44px}
  .sc-card{grid-column:span 2;display:flex;flex-direction:column;padding:28px 26px 30px;border-radius:24px;background:${C.TINT};border:1px solid ${C.LINE}}
  .sc-card.wide{grid-column:span 3}
  .sc-ic{display:grid;place-items:center;width:46px;height:46px;border-radius:14px;background:#fff;color:${C.BLUE};box-shadow:0 10px 20px -14px rgba(16,42,67,.5)}
  .sc-card h3{margin:18px 0 0;font-family:var(--font-display),system-ui,sans-serif;font-size:21px;font-weight:700;letter-spacing:-.01em;line-height:1.25;color:${C.NAVY}}
  .sc-line{margin:10px 0 0;font-size:15.5px;line-height:1.6;font-weight:600;color:${C.NAVY}}
  .sc-card ul{list-style:none;margin:18px 0 0;padding:0;display:grid;gap:10px}
  .sc-card li{display:flex;align-items:flex-start;gap:10px;font-size:14.5px;line-height:1.5;color:${C.INK}}
  .sc-card li > span{flex:none;display:flex;align-items:center;justify-content:center;width:20px;height:20px;margin-top:1px;border-radius:50%;background:${C.BLUE};color:#fff}
  @media (max-width:1000px){.sc-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.sc-card,.sc-card.wide{grid-column:span 1}.sc-card:last-child{grid-column:span 2}}
  @media (max-width:640px){.sc-grid{grid-template-columns:1fr}.sc-card,.sc-card.wide,.sc-card:last-child{grid-column:span 1}}
`;
