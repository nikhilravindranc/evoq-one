"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useReducedMotion } from "framer-motion";
import { AMBER, AMBER_DEEP, AMBER_SOFT, BODY, G1, G2, INK, LINE, MUTED } from "./palette";

/* ServiceOps: "EVI and agents" as a dispatch board. A normal day: three technicians, jobs as bars on a time grid. Rain hits and
   SLA Delay Monitor (a background agent) flags Job 4821. EVI gathers the context and a compact plan slides in. Approve, and the job
   moves to Sam's row with a receipt. The day loops while the section is on screen and the pointer is away. Sample data. */

const START = 8, END = 17; // the board runs 8 AM to 5 PM
const pct = (h: number) => `${((h - START) / (END - START)) * 100}%`;
const HOURS = [8, 9, 10, 11, 12, 13, 14, 15, 16];
const hlabel = (h: number) => `${h > 12 ? h - 12 : h}${h < 12 ? "a" : "p"}`;

type Bar = { id: string; row: number; from: number; to: number; title: string; sub?: string };
const FIXED: Bar[] = [
  { id: "4810", row: 0, from: 8, to: 10.5, title: "Job 4810", sub: "AC service" },
  { id: "4815", row: 1, from: 8.5, to: 11, title: "Job 4815", sub: "Boiler check" },
  { id: "4830", row: 1, from: 11.5, to: 13, title: "Job 4830", sub: "Filter swap" },
  { id: "4818", row: 2, from: 8, to: 12, title: "Job 4818", sub: "Install" },
  { id: "4826", row: 2, from: 13, to: 16, title: "Job 4826", sub: "Inspection" },
];
const TECH = ["Ravi K.", "Sam T.", "Priya N."];
const TOTAL = 10400;
const AT = [0, 1800, 4000, 6800]; // normal day, rain and flag, plan, approved

const STEPS: [string, string][] = [
  ["Reassign Job 4821 to Sam", "Free from 1:30 PM, Gold SLA"],
  ["Send 10 minute ETA updates", "2 customers, approved template"],
  ["Reserve the compressor valve", "3 in stock"],
];

export function ServiceOpsEviAgents() {
  const reduce = !!useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const [beat, setBeat] = useState(0);
  const [visible, setVisible] = useState(false);
  const [hover, setHover] = useState(false);
  const [round, setRound] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const running = visible && !hover && !reduce;
  useEffect(() => {
    if (!running) return;
    const ts = AT.map((ms, n) => window.setTimeout(() => setBeat(n), ms));
    ts.push(window.setTimeout(() => setRound((r) => r + 1), TOTAL));
    return () => ts.forEach(window.clearTimeout);
  }, [round, running]);

  const b = reduce ? 3 : beat;
  const moved = b >= 3;
  const late = b >= 1 && !moved; // the job 4821 bar is flagged until it is reassigned
  const jobRow = moved ? 1 : 0;
  const jobFrom = moved ? 13.5 : 13;
  const jobTo = moved ? 16 : 15.5;

  return (
    <section className="v2-sec v2-out" ref={ref} aria-labelledby="ea-h">
      <style>{css}</style>
      <div className="v2-in">
        <div className="ea-head">
          <span className="v2-label">EVI and agents</span>
          <h2 id="ea-h" className="ea-h v2-h2"><span>EVI and agents keep</span> <span>every job on time.</span></h2>
          <p>EVI answers questions about the records your role can open, and prepares work for a person to review, approve or dismiss. In the background, agents such as SLA Delay Monitor watch the schedule and flag jobs likely to slip. EVI then hands the dispatcher one plan. Agents start in draft mode, and nothing changes until you approve.</p>
        </div>

        <div className="ea-board" onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)} role="group" aria-label="Dispatch board: a delayed job is flagged, then reassigned after approval">
          <div className="ea-top">
            <b>Dispatch board</b><span>Tuesday</span>
            <em className={`ea-chip s${b}`}>{["Normal day", "Rain delay detected", "Plan ready for review", "Approved and reassigned"][b]}</em>
          </div>

          <div className="ea-scroll">
            <div className="ea-grid">
              <div className="ea-hours">
                <span />
                <div>{HOURS.map((h) => <i key={h}>{hlabel(h)}</i>)}</div>
              </div>

              <div className="ea-rows">
                {TECH.map((t) => (
                  <div className="ea-row" key={t}><span className="ea-tech">{t}</span><div className="ea-track" /></div>
                ))}

                <div className="ea-bars">
                  {FIXED.map((x) => (
                    <div key={x.id} className="ea-bar" style={{ top: x.row * 56 + 8, left: pct(x.from), width: `calc(${pct(x.to)} - ${pct(x.from)})` }}>
                      <b>{x.title}</b><small>{x.sub}</small>
                    </div>
                  ))}
                  <div className={`ea-bar hero${late ? " late" : ""}${moved ? " ok" : ""}`}
                    style={{ top: jobRow * 56 + 8, left: pct(jobFrom), width: `calc(${pct(jobTo)} - ${pct(jobFrom)})` }}>
                    <b>Job 4821</b><small>{late ? "SLA at risk" : moved ? "Reassigned to Sam" : "Compressor repair"}</small>
                  </div>
                  <span className={`ea-rain${b >= 1 && !moved ? " on" : ""}`} style={{ left: pct(12.5), width: `calc(${pct(16)} - ${pct(12.5)})` }} aria-hidden="true">Heavy rain</span>
                </div>
              </div>
            </div>
          </div>

          <div className={`ea-agent${b >= 1 ? " on" : ""}`}>
            <i className="ea-dot" />
            <span><b>SLA Delay Monitor</b> · Background · 1:15 PM</span>
            <p>Heavy rain is delaying three technicians. Job 4821 will miss its window.</p>
          </div>

          <aside className={`ea-plan${b >= 2 ? " in" : ""}`} aria-label="Plan prepared by EVI">
            <div className="ea-plan-h"><Image src="/ai/evi-symbol.png" alt="" width={18} height={18} /><b>EVI plan</b><span>External message</span></div>
            <ul>
              {STEPS.map(([t, s], i) => (
                <li key={t} className={b >= 2 ? "in" : ""} style={{ transitionDelay: b >= 2 ? `${250 + i * 300}ms` : "0ms" }}>
                  <i className="ea-box" /><span>{t}<small>{s}</small></span>
                </li>
              ))}
            </ul>
            <div className="ea-foot">
              <span className={`ea-btns${moved ? " gone" : ""}`}><span>Dismiss</span><span className={`ea-go${moved ? " press" : ""}`}>Approve</span></span>
              <span className={`ea-done${moved ? " in" : ""}`}>
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M4 8.4l2.6 2.6L12 5.6" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                Approved by you · Undo available
              </span>
            </div>
          </aside>
        </div>

        <div className="ea-bottom">
          <span>Sample data, shown for illustration.</span>
          <Link href="/products/ai">Explore EVI and agents <svg width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg></Link>
        </div>
      </div>
    </section>
  );
}

const css = `
  @keyframes eaPulse{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.4;transform:scale(.7)}}
  @keyframes eaLate{0%,100%{box-shadow:0 0 0 0 rgba(245,165,36,.5)}50%{box-shadow:0 0 0 6px rgba(245,165,36,0)}}
  .ea-head{max-width:820px;margin-bottom:34px}
  .ea-head .v2-label{margin-bottom:14px}
  .ea-h span{display:block}.ea-h span+span{color:#9C958B}
  .ea-head p{margin:18px 0 0;font-size:17px;line-height:1.6;max-width:66ch}
  .ea-board{position:relative;border-radius:20px;background:#fff;border:1px solid ${LINE};box-shadow:0 30px 60px -40px rgba(32,26,20,.4);overflow:hidden}
  .ea-top{display:flex;align-items:center;gap:10px;padding:14px 18px;background:${G1};border-bottom:1px solid ${LINE};font-size:14px;color:${INK}}
  .ea-top span{color:${MUTED}}
  .ea-chip{margin-left:auto;font-style:normal;padding:4px 12px;border-radius:999px;background:${G2};font-size:12px;font-weight:700;color:${BODY};transition:background .3s ease,color .3s ease}
  .ea-chip.s1{background:${AMBER_SOFT};color:#7A4A07}
  .ea-chip.s2{background:#FFE9B8;color:#7A4A07}
  .ea-chip.s3{background:#DDF3E6;color:#167A43}
  .ea-scroll{overflow-x:auto;padding:14px 18px 6px}
  .ea-grid{min-width:660px}
  .ea-hours{display:grid;grid-template-columns:78px 1fr;margin-bottom:6px}
  .ea-hours div{display:grid;grid-template-columns:repeat(${HOURS.length},1fr)}
  .ea-hours i{font-style:normal;font-size:11px;font-weight:600;color:${MUTED};border-left:1px solid ${LINE};padding-left:5px}
  .ea-rows{position:relative}
  .ea-row{display:grid;grid-template-columns:78px 1fr;height:56px;border-top:1px solid ${LINE}}
  .ea-tech{display:flex;align-items:center;font-size:13px;font-weight:600;color:${INK}}
  .ea-track{background-image:repeating-linear-gradient(90deg,transparent 0,transparent calc(100% / ${HOURS.length} - 1px),${LINE} calc(100% / ${HOURS.length} - 1px),${LINE} calc(100% / ${HOURS.length}))}
  .ea-bars{position:absolute;left:78px;right:0;top:0;bottom:0}
  .ea-bar{position:absolute;height:40px;display:flex;flex-direction:column;justify-content:center;padding:0 10px;border-radius:9px;background:${G2};box-shadow:inset 0 0 0 1px rgba(32,26,20,.1);overflow:hidden;white-space:nowrap;transition:top .9s cubic-bezier(.22,1,.36,1),left .9s cubic-bezier(.22,1,.36,1),width .9s cubic-bezier(.22,1,.36,1),background .4s ease,box-shadow .4s ease}
  .ea-bar b{font-size:12.5px;color:${INK}}
  .ea-bar small{font-size:11px;color:${MUTED}}
  .ea-bar.hero{background:#E3EDFF;box-shadow:inset 0 0 0 1px rgba(29,78,216,.3)}
  .ea-bar.hero.late{background:${AMBER_SOFT};box-shadow:inset 0 0 0 2px ${AMBER};animation:eaLate 1.4s ease-in-out infinite}
  .ea-bar.hero.late small{color:#7A4A07;font-weight:700}
  .ea-bar.hero.ok{background:#DDF3E6;box-shadow:inset 0 0 0 2px #22A05A;animation:none}
  .ea-bar.hero.ok small{color:#167A43;font-weight:700}
  .ea-rain{position:absolute;top:2px;height:20px;display:flex;align-items:center;justify-content:center;border-radius:6px;background:rgba(32,26,20,.06);font-size:10.5px;font-weight:700;letter-spacing:.04em;text-transform:uppercase;color:${MUTED};opacity:0;transform:translateY(-6px);transition:opacity .5s ease,transform .5s ease;pointer-events:none;top:-2px}
  .ea-rain.on{opacity:1;transform:none}
  .ea-agent{display:flex;flex-wrap:wrap;align-items:center;gap:6px 10px;margin:8px 18px 18px;padding:10px 14px;border-radius:12px;background:${AMBER_SOFT};font-size:13px;color:#7A4A07;opacity:.4;transition:opacity .5s ease}
  .ea-agent.on{opacity:1}
  .ea-agent p{margin:0;flex-basis:100%;font-size:13.5px;font-weight:600;color:${INK}}
  .ea-dot{width:8px;height:8px;border-radius:50%;background:#1FA971}
  .ea-agent.on .ea-dot{animation:eaPulse 1.4s ease-in-out infinite}
  .ea-plan{position:absolute;right:18px;top:92px;width:310px;padding:14px 16px;border-radius:16px;background:#fff;box-shadow:0 0 0 1.5px ${AMBER_DEEP},0 28px 50px -22px rgba(32,26,20,.5);opacity:0;transform:translateX(40px);pointer-events:none;transition:opacity .55s ease,transform .6s cubic-bezier(.22,1,.36,1)}
  .ea-plan.in{opacity:1;transform:none}
  .ea-plan-h{display:flex;align-items:center;gap:8px;margin-bottom:10px}
  .ea-plan-h img{object-fit:contain}
  .ea-plan-h b{font-size:12px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:${INK}}
  .ea-plan-h span{margin-left:auto;padding:3px 10px;border-radius:999px;background:${AMBER_SOFT};font-size:11px;font-weight:700;color:#7A4A07}
  .ea-plan ul{list-style:none;margin:0;padding:0;display:grid;gap:6px}
  .ea-plan li{display:flex;align-items:flex-start;gap:9px;padding:8px 10px;border-radius:10px;background:${G1};opacity:0;transform:translateX(12px);transition:opacity .45s ease,transform .45s ease}
  .ea-plan li.in{opacity:1;transform:none}
  .ea-plan li span{flex:1;font-size:12.5px;line-height:1.35;color:${INK}}
  .ea-plan li small{display:block;font-size:11px;color:${MUTED}}
  .ea-box{flex:none;width:15px;height:15px;margin-top:1px;border-radius:4px;background:${AMBER_DEEP} url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath d='M4 8.4l2.6 2.6L12 5.6' fill='none' stroke='%23fff' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E") center / 11px no-repeat}
  .ea-foot{position:relative;margin-top:10px;min-height:34px}
  .ea-btns{position:absolute;right:0;top:0;display:flex;gap:6px;transition:opacity .35s ease}
  .ea-btns span{padding:7px 14px;border-radius:999px;font-size:12px;font-weight:700;color:${MUTED}}
  .ea-btns .ea-go{background:${AMBER};color:${INK};transition:transform .25s ease,box-shadow .25s ease}
  .ea-btns .ea-go.press{transform:scale(.94);box-shadow:0 0 0 5px rgba(245,165,36,.35)}
  .ea-btns.gone{opacity:0}
  .ea-done{position:absolute;inset:0;display:flex;align-items:center;gap:7px;padding:0 11px;border-radius:10px;background:#22A05A;color:#fff;font-size:12px;font-weight:700;opacity:0;transform:translateY(6px);transition:opacity .45s ease .25s,transform .45s ease .25s}
  .ea-done.in{opacity:1;transform:none}
  .ea-bottom{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;margin-top:16px;font-size:12.5px;color:${MUTED}}
  .ea-bottom a{display:inline-flex;align-items:center;gap:7px;font-family:var(--font-display),system-ui,sans-serif;font-size:15px;font-weight:600;color:${INK};text-decoration:none;border-bottom:2px solid ${AMBER}}
  .ea-bottom a:hover{border-color:${AMBER_DEEP}}
  @media (max-width:900px){
    .ea-plan{position:static;width:auto;margin:0 18px 12px;transform:translateY(10px);display:none}
    .ea-plan.in{display:block;transform:none}
  }
  @media (prefers-reduced-motion:reduce){.ea-bar,.ea-plan,.ea-plan li,.ea-done,.ea-btns,.ea-rain,.ea-agent{transition:none}.ea-bar.hero.late,.ea-agent.on .ea-dot{animation:none}}
`;
