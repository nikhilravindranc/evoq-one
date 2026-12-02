"use client";

import Image from "next/image";
import { useState, type ReactNode } from "react";
import { FEATURES, type Feature } from "./HnFeatures";
import { Ico, type IconName } from "./HnIcons";
import { AllScreenStyles } from "./HnScreensMore";
import { SOLUTION_BACKDROPS } from "./hnImages";
import { T, SURFACE } from "./hnTheme";

/* Five layout options for the main page's feature section, for review (docs/healthcare-landing-plan.md, section 4). All five carry the same eight
   features and the same drawn app screens, and all are shorter than the current section. 1 Vertical list and visual (the Stacker style
   reference), 2 Grouped pills and a feature list (the SimplePractice "Intuitive tools" pattern), 3 Dock tabs under a scenic stage, 4 Bento
   overview, 5 Photo stage with a glass caption. Nothing here is linked from the live pages. */

const SPARK = (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z" /><path d="M18 15l.8 2.2L21 18l-2.2.8L18 21l-.8-2.2L15 18l2.2-.8z" /></svg>
);
const ICON: Record<string, IconName | "spark"> = { Calendar: "calendar", "Online booking": "clock", "Patient records": "visit", Enquiries: "message", "Follow ups": "refresh", Campaigns: "bell", Analytics: "chart", AI: "spark" };
const Icon = ({ tab, size = 22 }: { tab: string; size?: number }) => (ICON[tab] === "spark" ? SPARK : <Ico n={ICON[tab] as IconName} size={size} />);

const Float = ({ f }: { f: Feature }) => (
  <>
    <div className="fo-fl g1"><span>{f.chip}</span></div>
    <div className="fo-fl g2">{f.card.face ? <Image src={`/healthcare/avatars/${f.card.face}.jpg`} alt="" width={30} height={30} className="fo-face" /> : null}<span><b>{f.card.t}</b><small>{f.card.s}</small></span></div>
  </>
);

function Label({ n, title, note }: { n: number; title: string; note: string }) {
  return <p className="fo-label"><b>Option {n}. {title}</b><span>{note}</span></p>;
}

/* ---- Option 1: vertical list and visual ---- */
function Option1() {
  const [n, setN] = useState(0);
  const f = FEATURES[n];
  return (
    <section className="fo fo1">
      <div className="fo-head"><i className="fo-eyebrow"><Ico n="tick" size={12} sw={3} />Features</i><h2>What you can do in EVOQ Healthcare.</h2></div>
      <div className="fo1-line" />
      <div className="fo1-grid">
        <div className="fo1-list" role="tablist" aria-orientation="vertical" aria-label="Features, option 1">
          {FEATURES.map((x, i) => (
            <button key={x.tab} type="button" role="tab" aria-selected={i === n} className={i === n ? "on" : ""} onClick={() => setN(i)}>
              <span className="ic"><Icon tab={x.tab} size={20} /></span>
              <span className="tx"><b>{x.tab}</b>{i === n ? <small>{x.desc}</small> : null}</span>
            </button>
          ))}
        </div>
        <div className="fo1-vis" key={f.tab}>
          <span className="fo-grid-bg" aria-hidden="true" />
          <div className="fo-screen">{f.screen()}</div>
          <Float f={f} />
        </div>
      </div>
    </section>
  );
}

/* ---- Option 2: grouped pills and a feature list ---- */
const GROUPS: { g: string; d: string; items: string[] }[] = [
  { g: "Run the day", d: "From the schedule to online booking and the follow ups that keep patients returning, the front desk and the providers work from a single day.", items: ["Calendar", "Online booking", "Follow ups"] },
  { g: "Know your patients", d: "Every enquiry and every record in a form the whole team can read, with consent, notes and the treatment plan close at hand.", items: ["Patient records", "Enquiries"] },
  { g: "Grow and learn", d: "Plan campaigns for patients who agreed to hear from you, see what is working, and let agents surface items for your team to review.", items: ["Campaigns", "Analytics", "AI"] },
];

function Option2() {
  const [g, setG] = useState(0);
  const [pick, setPick] = useState<string[]>(GROUPS.map((x) => x.items[0]));
  const grp = GROUPS[g];
  const tab = pick[g];
  const f = FEATURES.find((x) => x.tab === tab)!;
  return (
    <section className="fo fo2">
      <h2 className="fo2-h">What you can do in EVOQ Healthcare.</h2>
      <div className="fo2-seg" role="tablist" aria-label="Feature groups, option 2">
        {GROUPS.map((x, i) => <button key={x.g} type="button" role="tab" aria-selected={i === g} className={i === g ? "on" : ""} onClick={() => setG(i)}>{x.g}</button>)}
      </div>
      <div className="fo2-grid">
        <div className="fo2-text">
          <h3>{grp.g}</h3>
          <p>{grp.d}</p>
          <ul>
            {grp.items.map((it) => (
              <li key={it}>
                <button type="button" aria-pressed={it === tab} className={it === tab ? "on" : ""} onClick={() => setPick((p) => p.map((v, i) => (i === g ? it : v)))}>
                  <span className="ic"><Icon tab={it} size={18} /></span>
                  <span className="tx"><b>{it}</b>{it === tab ? <small>{FEATURES.find((x) => x.tab === it)!.desc}</small> : null}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
        <div className="fo2-vis" key={f.tab}>
          <div className="fo-screen">{f.screen()}</div>
          <Float f={f} />
        </div>
      </div>
    </section>
  );
}

/* ---- Option 3: dock tabs under a scenic stage ---- */
function Option3() {
  const [n, setN] = useState(0);
  const f = FEATURES[n];
  const bg = SOLUTION_BACKDROPS[[1, 2, 3, 4, 1, 2, 3, 4][n]].src;
  return (
    <section className="fo fo3">
      <div className="fo-head center"><i className="fo-eyebrow">Features</i><h2>What you can do in EVOQ Healthcare.</h2></div>
      <div className="fo3-stage" style={{ backgroundImage: `url(${bg})` }} key={f.tab}>
        <span className="fo3-scrim" aria-hidden="true" />
        <div className="fo3-cap">
          <h3>{f.title}</h3>
          <p>{f.desc}</p>
          <ul>{f.points.slice(0, 3).map((p) => <li key={p}>{p}</li>)}</ul>
        </div>
        <div className="fo-screen">{f.screen()}</div>
      </div>
      <div className="fo3-dock" role="tablist" aria-label="Features, option 3">
        {FEATURES.map((x, i) => (
          <button key={x.tab} type="button" role="tab" aria-selected={i === n} className={i === n ? "on" : ""} onClick={() => setN(i)}>
            <Icon tab={x.tab} size={20} /><span>{x.tab}</span>
          </button>
        ))}
      </div>
    </section>
  );
}

/* ---- Option 4: bento overview ---- */
const MINI: Record<string, () => ReactNode> = {
  Calendar: () => <div className="fo4-m"><i className="w">Sarah Johnson · Waiting</i><i className="a">Priya Menon · Arrived</i><i className="c">Olivia Bennett · Confirmed</i></div>,
  "Online booking": () => <div className="fo4-m row"><i>10:00</i><i className="on">10:30</i><i>11:00</i></div>,
  "Patient records": () => <div className="fo4-m"><i className="a">Signed consent on file</i><span className="bar"><u /></span><small>Treatment plan, 3 of 6 steps</small></div>,
  Enquiries: () => <div className="fo4-m"><span className="src"><small>Website form</small><u style={{ width: "100%" }} /></span><span className="src"><small>Walk-in</small><u style={{ width: "55%" }} /></span><span className="src"><small>Campaign</small><u style={{ width: "48%" }} /></span></div>,
  "Follow ups": () => <div className="fo4-m"><i className="w">3 due today</i><i className="o">2 overdue</i><i>5 upcoming</i></div>,
  Campaigns: () => <div className="fo4-m"><b className="big">7 <small>eligible of 21</small></b><small>Only people who agreed to marketing</small></div>,
  Analytics: () => <div className="fo4-m"><b className="big">18% <small>enquiry to appointment</small></b><small>38 enquiries, last 30 days</small></div>,
  AI: () => <div className="fo4-m dark"><i className="me">Who is waiting now?</i><i className="ans">3 patients are currently waiting.</i></div>,
};

function Option4() {
  return (
    <section className="fo fo4">
      <div className="fo-head center"><i className="fo-eyebrow">Features</i><h2>What you can do in EVOQ Healthcare.</h2></div>
      <div className="fo4-grid">
        {FEATURES.map((f) => (
          <article key={f.tab} className={f.tab === "AI" ? "deep" : ""}>
            <span className="ic"><Icon tab={f.tab} /></span>
            <h3>{f.title}</h3>
            <p>{f.desc}</p>
            {MINI[f.tab]()}
          </article>
        ))}
      </div>
    </section>
  );
}

/* ---- Option 5: photo stage with a glass caption ---- */
function Option5() {
  const [n, setN] = useState(0);
  const f = FEATURES[n];
  return (
    <section className="fo fo5">
      <div className="fo5-stage" style={{ backgroundImage: `url(${SOLUTION_BACKDROPS[1].src})` }}>
        <span className="fo5-scrim" aria-hidden="true" />
        <div className="fo5-top">
          <div><i className="fo-eyebrow light">Features</i><h2>What you can do in EVOQ Healthcare.</h2></div>
          <div className="fo5-chips" role="tablist" aria-label="Features, option 5">
            {FEATURES.map((x, i) => <button key={x.tab} type="button" role="tab" aria-selected={i === n} className={i === n ? "on" : ""} onClick={() => setN(i)}>{x.tab}</button>)}
          </div>
        </div>
        <div className="fo5-body" key={f.tab}>
          <div className="fo5-glass">
            <h3>{f.title}</h3>
            <p>{f.desc}</p>
            <ul>{f.points.slice(0, 3).map((p) => <li key={p}>{p}</li>)}</ul>
          </div>
          <div className="fo-screen">{f.screen()}</div>
        </div>
      </div>
    </section>
  );
}

export function HnFeatureOptions() {
  return (
    <div className="fo-root">
      <AllScreenStyles />
      <style>{css}</style>
      <Label n={1} title="Vertical list and visual" note="The Stacker style reference: heading, dotted rule, a list of features that opens its description, and the visual on the right." />
      <Option1 />
      <Label n={2} title="Grouped pills and a feature list" note="The SimplePractice pattern: three groups as pills, a feature list for the group, and the visual beside it." />
      <Option2 />
      <Label n={3} title="Dock tabs under a scenic stage" note="A scenic stage with a caption and the screen, and an icon dock below to switch features." />
      <Option3 />
      <Label n={4} title="Bento overview" note="All eight features at once as tiles with a small card each, no tabs. The shortest and the most scannable; the full screens live on the Solutions page." />
      <Option4 />
      <Label n={5} title="Photo stage with a glass caption" note="A sharp interior photograph, feature chips along the top, a glass caption card and the screen overlapping it." />
      <Option5 />
    </div>
  );
}

const css = `
  .fo-root{font-family:var(--font-sans),system-ui,sans-serif;color:${T.navy}}
  .fo-root *{box-sizing:border-box}
  .fo-label{max-width:1240px;margin:56px auto 14px;padding:0 24px;display:grid;gap:4px}
  .fo-label b{font-size:15px;letter-spacing:.02em;color:${T.navy};text-transform:uppercase}.fo-label span{font-size:14px;color:${T.soft};max-width:80ch}
  .fo{max-width:1240px;margin:0 auto;padding:0 24px}
  .fo h2{margin:0;font-family:var(--font-display),system-ui,sans-serif;font-size:clamp(28px,3.2vw,42px);line-height:1.1;letter-spacing:-.02em;font-weight:700;color:${T.navy};text-wrap:balance}
  .fo h3{margin:0;font-family:var(--font-display),system-ui,sans-serif;font-weight:700;color:${T.navy}}
  .fo-eyebrow{display:inline-flex;align-items:center;gap:8px;margin-bottom:16px;padding:6px 12px;border-radius:999px;background:#F1F5F7;font-style:normal;font-size:12.5px;font-weight:700;color:${T.slate}}
  .fo-eyebrow.light{background:rgba(255,255,255,.85)}
  .fo-head.center{text-align:center;margin-bottom:28px}
  .fo-screen{width:min(100%,640px);position:relative;z-index:1}
  .fo-screen .sk-seg,.fo-screen .sk-list,.fo-screen .sk-tabs,.fo-screen .sk-figs small,.fo-screen .sk-rules+.sk-sub,.fo-screen .sk-head small{display:none}
  .fo-screen .sk-tbl tbody tr:nth-child(n+5){display:none}
  .fo-screen section[aria-label="Before this appointment"] .sk-check{display:none}
  .fo-fl{position:absolute;z-index:2;display:flex;align-items:center;gap:10px;padding:10px 14px;border-radius:16px;background:rgba(255,255,255,.94);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);box-shadow:0 14px 34px rgba(16,42,67,.2),inset 0 0 0 1px rgba(255,255,255,.8);font-size:13px;color:${T.slate}}
  .fo-fl span{display:grid}.fo-fl b{font-size:13.5px;color:${T.navy}}.fo-fl small{font-size:12px;color:${T.soft}}
  .fo-fl.g1{left:18px;top:18px;max-width:260px;line-height:1.35}.fo-fl.g2{right:18px;bottom:18px}
  .fo-face{border-radius:50%;object-fit:cover}
  .fo-grid-bg{position:absolute;inset:0;opacity:.6;background-image:linear-gradient(rgba(16,42,67,.05) 1px,transparent 1px),linear-gradient(90deg,rgba(16,42,67,.05) 1px,transparent 1px);background-size:36px 36px}

  /* option 1 */
  .fo1-line{height:0;border-top:2px dotted #D6DEE4;margin:28px 0 30px}
  .fo1-grid{display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.4fr);gap:36px;align-items:stretch}
  .fo1-list{display:grid;align-content:start;gap:6px}
  .fo1-list button{display:flex;gap:14px;align-items:flex-start;width:100%;padding:14px 16px;border:0;border-radius:16px;background:transparent;font-family:inherit;text-align:left;cursor:pointer;color:${T.soft};transition:background .2s}
  .fo1-list button:hover{background:#F6F9FB}
  .fo1-list button.on{background:#F1F5F7;color:${T.navy};box-shadow:0 1px 0 rgba(16,42,67,.06),inset 0 0 0 1px rgba(16,42,67,.05)}
  .fo1-list .ic{display:grid;place-items:center;width:34px;height:34px;border-radius:10px;flex:none;color:${T.slate}}
  .fo1-list .on .ic{background:#fff;color:${T.blue};box-shadow:0 4px 12px -6px rgba(16,42,67,.4)}
  .fo1-list .tx{display:grid;gap:6px;padding-top:6px}.fo1-list b{font-size:16px;font-weight:600}.fo1-list small{font-size:14px;line-height:1.55;color:${T.soft}}
  .fo1-vis{position:relative;display:grid;place-items:center;padding:76px 28px 56px;border-radius:32px;background:linear-gradient(160deg,#F1F5F7,#E8F0F6);box-shadow:inset 0 0 0 1px rgba(16,42,67,.05);overflow:hidden}

  /* option 2 */
  .fo2{padding:44px 40px 40px;max-width:1240px;border-radius:40px;background:linear-gradient(180deg,#E7F6F1,#EDF6FB)}
  .fo2-h{text-align:center}
  .fo2-seg{display:flex;width:max-content;max-width:100%;margin:24px auto 0;padding:6px;border-radius:999px;background:#fff;box-shadow:0 8px 26px -14px rgba(16,42,67,.35);overflow-x:auto;scrollbar-width:none}
  .fo2-seg button{flex:none;padding:12px 24px;border:0;border-radius:999px;background:transparent;font-family:inherit;font-size:15px;font-weight:600;color:${T.slate};cursor:pointer}
  .fo2-seg button.on{background:#B6E7D6;color:${T.navy}}
  .fo2-grid{display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.3fr);gap:48px;align-items:center;margin-top:34px}
  .fo2-text h3{font-size:30px;line-height:1.15}.fo2-text>p{margin:14px 0 20px;font-size:16px;line-height:1.65;color:${T.slate}}
  .fo2-text ul{list-style:none;margin:0;padding:0;display:grid;gap:4px}
  .fo2-text li button{display:flex;gap:12px;align-items:flex-start;width:100%;padding:10px 12px;border:0;border-radius:14px;background:transparent;font-family:inherit;text-align:left;cursor:pointer;color:${T.navy}}
  .fo2-text li button.on{background:rgba(255,255,255,.75)}
  .fo2-text .ic{display:grid;place-items:center;width:30px;height:30px;border-radius:9px;background:#fff;flex:none;color:${T.blue}}
  .fo2-text .tx{display:grid;gap:4px;padding-top:3px}.fo2-text b{font-size:15.5px;border-bottom:2px solid transparent}.fo2-text .on b{border-color:${T.navy};justify-self:start}
  .fo2-text small{font-size:13.5px;line-height:1.5;color:${T.slate}}
  .fo2-vis{position:relative;display:grid;place-items:center;padding:72px 24px 46px;border-radius:28px;background:#fff;box-shadow:0 24px 56px -34px rgba(16,42,67,.4);overflow:hidden}

  /* option 3 */
  .fo3-stage{position:relative;display:grid;grid-template-columns:minmax(0,340px) minmax(0,1fr);gap:28px;align-items:center;padding:36px;border-radius:36px;background-size:cover;background-position:center;isolation:isolate;overflow:hidden;min-height:520px}
  .fo3-scrim{position:absolute;inset:0;z-index:-1;background:linear-gradient(100deg,rgba(255,255,255,.88),rgba(255,255,255,.5) 55%,rgba(238,246,255,.25))}
  .fo3-cap h3{font-size:28px;line-height:1.15}.fo3-cap p{margin:12px 0 16px;font-size:16px;line-height:1.6;color:${T.slate}}
  .fo3-cap ul{list-style:none;margin:0;padding:0;display:grid;gap:10px}.fo3-cap li{position:relative;padding-left:26px;font-size:14.5px;line-height:1.45;color:${T.ink}}
  .fo3-cap li::before{content:"";position:absolute;left:0;top:3px;width:16px;height:16px;border-radius:50%;background:${T.blue}}
  .fo3-stage .fo-screen{justify-self:end}
  .fo3-dock{display:flex;gap:6px;width:max-content;max-width:100%;margin:-30px auto 0;position:relative;z-index:3;padding:8px;border-radius:24px;background:#fff;box-shadow:0 18px 44px -18px rgba(16,42,67,.45);overflow-x:auto;scrollbar-width:none}
  .fo3-dock button{display:grid;justify-items:center;gap:6px;min-width:84px;padding:10px 12px;border:0;border-radius:16px;background:transparent;font-family:inherit;font-size:12.5px;font-weight:600;color:${T.soft};cursor:pointer}
  .fo3-dock button.on{background:${T.blueMist};color:${T.blue}}

  /* option 4 */
  .fo4-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px}
  .fo4-grid article{display:flex;flex-direction:column;padding:22px;border-radius:26px;background:linear-gradient(180deg,#F6F9FB,#EEF6FF);box-shadow:inset 0 0 0 1px rgba(16,42,67,.05);min-height:292px}
  .fo4-grid article.deep{background:${SURFACE.deep};color:#fff}.fo4-grid article.deep h3{color:#fff}.fo4-grid article.deep p{color:rgba(255,255,255,.8)}
  .fo4-grid .ic{display:grid;place-items:center;width:42px;height:42px;border-radius:13px;background:#fff;color:${T.blue};box-shadow:0 8px 18px -12px rgba(16,42,67,.5)}
  .fo4-grid h3{margin:14px 0 6px;font-size:19px}.fo4-grid p{margin:0 0 14px;font-size:13.5px;line-height:1.5;color:${T.soft}}
  .fo4-m{margin-top:auto;display:grid;gap:6px;padding:12px;border-radius:16px;background:#fff;box-shadow:0 10px 26px -16px rgba(16,42,67,.45);color:${T.navy}}
  .fo4-m i{font-style:normal;padding:5px 10px;border-radius:999px;background:#F1F5F7;font-size:12px;font-weight:700;justify-self:start}
  .fo4-m i.w{background:#FEF3C7;color:#8A5A00}.fo4-m i.a{background:#DDF5F0;color:#0F6B60}.fo4-m i.c{background:#E0ECFB;color:#1F62B3}.fo4-m i.o{background:#FDE8E4;color:#B23A0E}
  .fo4-m.row{grid-template-columns:repeat(3,1fr)}.fo4-m.row i{justify-self:stretch;text-align:center;border-radius:10px}.fo4-m.row i.on{background:${T.blue};color:#fff}
  .fo4-m small{font-size:12px;color:${T.soft}}
  .fo4-m .bar{height:8px;border-radius:99px;background:#E6EDF2;overflow:hidden}.fo4-m .bar u{display:block;width:50%;height:100%;background:linear-gradient(90deg,${T.mint},${T.cyan})}
  .fo4-m .src{display:grid;grid-template-columns:78px 1fr;gap:8px;align-items:center}.fo4-m .src u{display:block;height:8px;border-radius:99px;background:#7FA7E8}
  .fo4-m .big{font-family:var(--font-display),system-ui,sans-serif;font-size:26px;line-height:1.1}.fo4-m .big small{font-size:12px;font-weight:500}
  .fo4-m.dark{background:rgba(255,255,255,.1);box-shadow:none}.fo4-m.dark .me{background:${T.blue};color:#fff;justify-self:end}.fo4-m.dark .ans{background:#fff;color:${T.navy};border-radius:12px 12px 12px 3px}

  /* option 5 */
  .fo5-stage{position:relative;padding:34px;border-radius:40px;background-size:cover;background-position:center;isolation:isolate;overflow:hidden}
  .fo5-scrim{position:absolute;inset:0;z-index:-1;background:linear-gradient(180deg,rgba(16,42,67,.62),rgba(16,42,67,.28) 55%,rgba(16,42,67,.5))}
  .fo5-top{display:flex;justify-content:space-between;align-items:flex-end;gap:24px;flex-wrap:wrap}
  .fo5-top h2{color:#fff;max-width:16ch}
  .fo5-chips{display:flex;flex-wrap:wrap;gap:8px;max-width:560px;justify-content:flex-end}
  .fo5-chips button{padding:10px 18px;border:0;border-radius:999px;background:rgba(255,255,255,.18);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);font-family:inherit;font-size:14px;font-weight:600;color:#fff;cursor:pointer;box-shadow:inset 0 0 0 1px rgba(255,255,255,.35)}
  .fo5-chips button.on{background:#fff;color:${T.navy}}
  .fo5-body{display:grid;grid-template-columns:minmax(0,360px) minmax(0,1fr);gap:20px;align-items:center;margin-top:26px}
  .fo5-glass{padding:26px;border-radius:26px;background:rgba(255,255,255,.88);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);box-shadow:0 24px 60px -24px rgba(0,0,0,.5)}
  .fo5-glass h3{font-size:26px;line-height:1.15}.fo5-glass p{margin:12px 0 14px;font-size:15.5px;line-height:1.6;color:${T.slate}}
  .fo5-glass ul{list-style:none;margin:0;padding:0;display:grid;gap:10px}.fo5-glass li{position:relative;padding-left:26px;font-size:14.5px;line-height:1.45;color:${T.ink}}
  .fo5-glass li::before{content:"";position:absolute;left:0;top:3px;width:16px;height:16px;border-radius:50%;background:${T.mint}}
  .fo5-body .fo-screen{justify-self:end}

  @media (max-width:1000px){
    .fo{padding:0 12px}
    .fo1-grid,.fo2-grid{grid-template-columns:1fr}
    .fo1-vis{padding:50px 14px 50px}
    .fo2{padding:28px 14px;border-radius:28px}
    .fo2-vis{padding:44px 12px 40px}
    .fo3-stage,.fo5-body{grid-template-columns:1fr}
    .fo3-stage .fo-screen,.fo5-body .fo-screen{justify-self:center}
    .fo3-stage,.fo5-stage{padding:22px 14px;border-radius:28px}
    .fo4-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
    .fo-fl.g1{left:10px;top:10px;max-width:220px}.fo-fl.g2{right:10px;bottom:10px}
  }
  @media (max-width:560px){.fo4-grid{grid-template-columns:1fr}.fo5-chips{justify-content:flex-start}}
`;
