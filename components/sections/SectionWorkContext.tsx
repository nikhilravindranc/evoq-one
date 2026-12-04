"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useReducedMotion } from "framer-motion";
import { INDUSTRIES, type IndustryKey } from "@/components/evi/eviData";

/* Home: "EVI and agents" as two streams into one inbox (option A). What you ask and what background agents start flow as two
   lines into one EVI point, which gathers the context and returns one plan to approve. The sources take turns and loop, pausing
   while the section is off screen or the pointer is over the diagram. Clicking a source plays it. Sample data throughout.
   (Option D, the live workspace window, is saved in components/evi/EviLiveWorkspace.tsx.) */

type Src = {
  by: "you" | "agent"; name: string; sub: string; industry: IndustryKey; ask?: string; context: string[]; mode?: string;
};

const SRC: Src[] = [
  { by: "you", name: "You ask EVI", sub: "Close a deal and set up onboarding", industry: "crm", ask: "Close Meridian Foods as Won, schedule the onboarding kickoff and draft the service work order.", context: ["Meridian Foods deal", "Last call notes", "Service catalogue"] },
  { by: "agent", name: "SLA Delay Monitor", sub: "Keeps jobs on time", industry: "serviceops", context: ["Technician schedule", "Ticket 4821", "Gold SLA terms"], mode: "Guardrailed auto-run" },
  { by: "agent", name: "Overnight Invoice Matcher", sub: "Matches invoices", industry: "finance", context: ["412 vendor bills", "Purchase orders", "Delivery records"], mode: "Draft" },
  { by: "agent", name: "Waitlist Backfill", sub: "Fills cancelled slots", industry: "healthcare", context: ["Waitlist", "Coverage status", "Invitation message"], mode: "Draft" },
];

const H = 372; // height of the diagram in px; the source rows and the curves share these numbers
const ROW = 54;
const CY = [44, 190, 254, 318]; // vertical centre of each source
const HUB = 178; // vertical centre of the EVI point

const AT = [0, 1500, 3500, 6200]; // ms at which each beat starts: source, context, plan, approved
const TOTAL = 9200; // ms one source takes

export function SectionWorkContext() {
  const reduce = !!useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const [cur, setCur] = useState(0);
  const [beat, setBeat] = useState(0);
  const [visible, setVisible] = useState(false);
  const [hover, setHover] = useState(false);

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
    const ts = [0, 1, 2, 3].map((n) => window.setTimeout(() => setBeat(n), AT[n]));
    ts.push(window.setTimeout(() => setCur((j) => (j + 1) % SRC.length), TOTAL));
    return () => ts.forEach(window.clearTimeout);
  }, [cur, running]);

  const b = reduce ? 3 : beat;
  const S = SRC[cur];
  const plan = INDUSTRIES.find((i) => i.key === S.industry)!.plan;
  const flowing = running && b < 3;

  return (
    <section className="es-sec" ref={ref} aria-labelledby="es-h2">
      <style>{css}</style>
      <div className="es-in">
        <div className="es-head">
          <p className="es-eye"><Image src="/ai/evi-symbol.png" alt="" width={16} height={16} />EVI and agents</p>
          <h2 id="es-h2" className="es-h2">EVI and agents prepare the work. <span>You approve the plan.</span></h2>
          <p className="es-p">You ask EVI for some jobs. Background agents start others while you are away. Both flow into one EVI inbox, where EVI gathers the context and returns one plan to review. Agents start in draft mode, and nothing runs until you approve.</p>
        </div>

        <div className="es-grid" onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
          <div className="es-src" style={{ height: H }}>
            <span className="es-lane" style={{ top: 0 }}>Your request</span>
            <span className="es-lane" style={{ top: 120 }}>Background agents · running quietly</span>
            {SRC.map((s, i) => (
              <button key={s.name} type="button" className={`es-node${i === cur ? " on" : ""}${s.by === "agent" ? " ag" : ""}`} style={{ top: CY[i] - ROW / 2, height: ROW }}
                aria-pressed={i === cur} onClick={() => { setCur(i); setBeat(0); }}>
                {s.by === "agent" && <i className="es-dot" />}
                <span><b>{s.name}</b><small>{s.sub}</small></span>
              </button>
            ))}
          </div>

          <svg className="es-curves" viewBox={`0 0 100 ${H}`} preserveAspectRatio="none" aria-hidden="true">
            {CY.map((c, i) => (
              <path key={i} d={`M0 ${c} C55 ${c}, 45 ${HUB}, 100 ${HUB}`} fill="none" vectorEffect="non-scaling-stroke"
                className={`es-path${i === cur ? " on" : ""}${i === cur && flowing ? " flow" : ""}`} />
            ))}
          </svg>

          <div className="es-hub" style={{ height: H }}>
            <div className={`es-evi${b >= 1 ? " live" : ""}`} style={{ top: HUB - 46 }}>
              <span className="es-ring" /><span className="es-ring r2" />
              <Image src="/ai/evi-symbol.png" alt="EVI" width={52} height={52} />
            </div>
            <span className="es-cap" style={{ top: HUB + 54 }}>{b === 1 ? "Gathering context…" : b >= 2 ? "Context gathered" : "EVI inbox"}</span>
            <div className="es-ctx" style={{ top: HUB + 82 }}>
              {S.context.map((c, i) => <span key={c} className={b >= 1 ? "in" : ""} style={{ transitionDelay: b >= 1 ? `${i * 200}ms` : "0ms" }}>{c}</span>)}
            </div>
          </div>

          <div className={`es-plan${b >= 2 ? " in" : ""}`} style={{ minHeight: H }} key={cur}>
            <div className="es-plan-h"><b>One plan</b><span className="es-risk">{plan.risk}</span></div>
            <p className="es-from">{S.by === "you" ? "Asked by you" : `Prepared by ${S.name}`}</p>
            {S.ask && <p className="es-ask">{S.ask}</p>}
            <p className="es-intent">{plan.intent}</p>
            <ul>
              {plan.steps.map((st, i) => (
                <li key={st.text} className={b >= 2 ? "in" : ""} style={{ transitionDelay: b >= 2 ? `${250 + i * 350}ms` : "0ms" }}>
                  <i className="es-box" /><span>{st.text}<small>{st.note}</small></span>
                </li>
              ))}
            </ul>
            <div className="es-foot">
              <span className={`es-btns${b >= 3 ? " gone" : ""}`}><span>Dismiss</span><span>Edit</span><span className={`es-go${b >= 3 ? " press" : ""}`}>Approve &amp; execute</span></span>
              <span className={`es-done${b >= 3 ? " in" : ""}`}>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M4 8.4l2.6 2.6L12 5.6" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                Approved by you · Undo available{S.mode ? ` · ${S.mode}` : ""}
              </span>
            </div>
          </div>
        </div>
        <p className="es-note">Sample data, shown for illustration.</p>
        <div className="es-cta"><a href="/products/ai">Explore EVI and agents <svg width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg></a></div>
      </div>
    </section>
  );
}

const css = `
  @keyframes esFlow{to{stroke-dashoffset:-24}}
  @keyframes esPulse{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.4;transform:scale(.7)}}
  @keyframes esRing{0%{transform:scale(.9);opacity:.5}100%{transform:scale(1.5);opacity:0}}
  .es-sec{position:relative;background:linear-gradient(180deg,#fff 0%,#F4F2FF 100%);padding:64px 0 72px;overflow:hidden}
  .es-in{max-width:1220px;margin:0 auto;padding:0 20px}
  .es-head{max-width:820px;margin:0 auto 34px;text-align:center}
  .es-eye{display:inline-flex;align-items:center;gap:7px;margin:0 0 14px;padding:5px 12px;border-radius:999px;background:#EEEBFF;font-size:12px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:#3A3AC9}
  .es-eye img{object-fit:contain}
  .es-h2{margin:0;font-size:var(--h2-size);line-height:1.12;letter-spacing:-.03em;font-weight:700;color:#12131A;text-wrap:balance}
  .es-h2 span{color:#4747E0}
  .es-p{margin:14px 0 0;font-size:16.5px;line-height:1.6;color:#4B5563}
  .es-grid{display:grid;grid-template-columns:250px minmax(60px,1fr) 200px minmax(320px,1.15fr);align-items:start}
  .es-src,.es-hub{position:relative}
  .es-lane{position:absolute;left:0;font-size:11px;font-weight:700;letter-spacing:.05em;text-transform:uppercase;color:#7A8294}
  .es-node{all:unset;box-sizing:border-box;position:absolute;left:0;width:250px;cursor:pointer;display:flex;align-items:center;gap:10px;padding:0 14px;border-radius:14px;background:#fff;box-shadow:inset 0 0 0 1px rgba(31,36,48,.12);transition:box-shadow .25s ease,transform .25s ease}
  .es-node b{display:block;font-size:13.5px;line-height:1.25;color:#12131A}
  .es-node small{display:block;font-size:11.5px;color:#7A8294}
  .es-node:hover{box-shadow:inset 0 0 0 1px rgba(71,71,224,.45)}
  .es-node:focus-visible{outline:3px solid #4747E0;outline-offset:2px}
  .es-node.on{box-shadow:inset 0 0 0 2px #4747E0,0 14px 26px -18px rgba(71,71,224,.7)}
  .es-dot{flex:none;width:8px;height:8px;border-radius:50%;background:#1FA971}
  .es-node.on .es-dot{animation:esPulse 1.4s ease-in-out infinite}
  .es-curves{display:block;width:100%;height:${372}px}
  .es-path{stroke:#D8D6EC;stroke-width:1.5}
  .es-path.on{stroke:#4747E0;stroke-width:2.5}
  .es-path.flow{stroke-dasharray:6 6;animation:esFlow .9s linear infinite}
  .es-evi{position:absolute;left:3px;width:92px;height:92px;border-radius:50%;background:#fff;box-shadow:0 0 0 3px #8F7BFF,0 18px 34px -14px rgba(71,71,224,.6);display:grid;place-items:center}
  .es-evi img{object-fit:contain}
  .es-ring{position:absolute;inset:0;border-radius:50%;box-shadow:0 0 0 2px #8F7BFF;opacity:0}
  .es-evi.live .es-ring{animation:esRing 1.8s ease-out infinite}
  .es-evi.live .r2{animation-delay:.9s}
  .es-cap{position:absolute;left:0;right:0;text-align:left;padding-left:2px;font-size:12px;font-weight:700;color:#3A3AC9}
  .es-ctx{position:absolute;left:0;right:0;display:grid;gap:6px;justify-items:start}
  .es-ctx span{padding:5px 12px;border-radius:999px;background:#fff;box-shadow:inset 0 0 0 1px rgba(71,71,224,.3);font-size:12px;font-weight:600;color:#2A2A8F;white-space:nowrap;opacity:0;transform:translateX(-26px);transition:opacity .5s ease,transform .6s cubic-bezier(.22,1,.36,1)}
  .es-ctx span.in{opacity:1;transform:none}
  .es-plan{display:flex;flex-direction:column;gap:9px;padding:18px 20px;border-radius:20px;background:#fff;box-shadow:0 0 0 1px rgba(31,36,48,.1);opacity:.4;transform:translateY(8px);transition:opacity .6s ease,transform .6s ease,box-shadow .6s ease;align-self:stretch}
  .es-plan.in{opacity:1;transform:none;box-shadow:0 0 0 1.5px rgba(71,71,224,.5),0 30px 50px -32px rgba(71,71,224,.6)}
  .es-plan-h{display:flex;align-items:center;justify-content:space-between}
  .es-plan-h b{font-size:12px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:#3A3AC9}
  .es-risk{padding:3px 10px;border-radius:999px;background:#FDEFD3;font-size:11px;font-weight:700;color:#9A5B06}
  .es-from{margin:0;font-size:12px;font-weight:600;color:#6B7280}
  .es-ask{margin:0;padding:9px 12px;border-radius:12px;background:#F4F2FF;font-size:13px;line-height:1.4;font-weight:600;color:#12131A}
  .es-intent{margin:0;font-size:15px;font-weight:700;line-height:1.35;color:#12131A}
  .es-plan ul{list-style:none;margin:0;padding:0;display:grid;gap:7px}
  .es-plan li{display:flex;align-items:flex-start;gap:10px;padding:8px 11px;border-radius:12px;background:#F6F6FB;opacity:0;transform:translateX(14px);transition:opacity .5s ease,transform .5s ease}
  .es-plan li.in{opacity:1;transform:none}
  .es-plan li span{flex:1;font-size:13px;line-height:1.4;color:#1F2430}
  .es-plan li small{display:block;font-size:11.5px;color:#7A8294}
  .es-box{flex:none;width:16px;height:16px;margin-top:1px;border-radius:5px;background:#4747E0 url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath d='M4 8.4l2.6 2.6L12 5.6' fill='none' stroke='%23fff' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E") center / 12px no-repeat}
  .es-foot{position:relative;margin-top:auto;min-height:36px}
  .es-btns{position:absolute;right:0;top:0;display:flex;gap:6px;transition:opacity .35s ease}
  .es-btns span{padding:7px 14px;border-radius:999px;font-size:12px;font-weight:700;color:#7A8294}
  .es-btns span:nth-child(2){box-shadow:inset 0 0 0 1.5px #CFCBFF;color:#3A3AC9}
  .es-btns .es-go{background:#4747E0;color:#fff;transition:transform .25s ease,box-shadow .25s ease}
  .es-btns .es-go.press{transform:scale(.94);box-shadow:0 0 0 5px rgba(71,71,224,.25)}
  .es-btns.gone{opacity:0}
  .es-done{position:absolute;inset:0;display:flex;align-items:center;gap:8px;padding:0 12px;border-radius:12px;background:#22A05A;color:#fff;font-size:12.5px;font-weight:700;opacity:0;transform:translateY(6px);transition:opacity .45s ease .25s,transform .45s ease .25s}
  .es-done.in{opacity:1;transform:none}
  .es-note{margin:16px 0 0;text-align:center;font-size:11.5px;color:#7A8294}
  .es-cta{display:flex;justify-content:center;margin-top:20px}
  .es-cta a{display:inline-flex;align-items:center;gap:8px;padding:12px 24px;border-radius:999px;background:#4747E0;color:#fff;font-size:14.5px;font-weight:600;text-decoration:none;box-shadow:0 12px 28px -12px rgba(71,71,224,.7);transition:background .15s ease,transform .15s ease}
  .es-cta a:hover{background:#3A3AC9;transform:translateY(-1px)}
  @media (max-width:1060px){
    .es-grid{grid-template-columns:1fr;gap:18px}
    .es-curves{display:none}
    .es-src{height:auto !important;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
    .es-lane{display:none}
    .es-node{position:static;width:auto;height:54px !important}
    .es-hub{height:auto !important;display:flex;flex-direction:column;align-items:center;gap:8px}
    .es-evi,.es-cap,.es-ctx{position:static;margin-left:0;top:auto !important}
    .es-cap{text-align:center;padding-left:0}
    .es-ctx{display:flex;flex-wrap:wrap;justify-content:center}
    .es-plan{min-height:0 !important}
  }
  @media (max-width:520px){.es-sec{padding:48px 0 56px}.es-src{grid-template-columns:1fr}}
  @media (prefers-reduced-motion:reduce){.es-path.flow,.es-node.on .es-dot,.es-evi.live .es-ring{animation:none}.es-ctx span,.es-plan,.es-plan li,.es-done,.es-btns{transition:none}}
`;
