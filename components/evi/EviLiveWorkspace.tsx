"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useReducedMotion } from "framer-motion";
import { INDUSTRIES, type IndustryKey } from "@/components/evi/eviData";

/* SAVED VERSION (option D). Drop-in section: <EviLiveWorkspace />. Self-contained (own heading, tabs, CSS prefix ew-). Not used on a page right now.
   Was the home "EVI and agents" section until option A replaced it. "EVI and agents" as one live workspace. One app window: a trigger arrives (you ask, or a background agent starts it),
   context chips fly in from your apps, a single plan builds step by step, and it is approved. Pick a job or let it run: the jobs
   play one after another and loop, pausing while the section is off screen or the pointer is over the window. Sample data. */

type Job = {
  by: "you" | "agent"; tab: string; industry: IndustryKey;
  trigger: { who: string; at?: string; text: string }; context: [string, string][]; mode?: string;
};

const JOBS: Job[] = [
  { by: "you", tab: "Close a deal", industry: "crm",
    trigger: { who: "You asked", text: "Close Meridian Foods as Won, schedule the onboarding kickoff and draft the service work order." },
    context: [["CRM", "Meridian Foods deal"], ["Notes", "Last call notes"], ["ServiceOps", "Service catalogue"]] },
  { by: "agent", tab: "Keep jobs on time", industry: "serviceops",
    trigger: { who: "SLA Delay Monitor", at: "1:15 PM", text: "Heavy rain is delaying three technicians. Three jobs will miss their window." },
    context: [["ServiceOps", "Technician schedule"], ["Desk", "Ticket 4821"], ["Contract", "Gold SLA terms"]], mode: "Guardrailed auto-run" },
  { by: "agent", tab: "Match invoices", industry: "finance",
    trigger: { who: "Overnight Invoice Matcher", at: "7:00 AM", text: "412 vendor bills matched to purchase orders. 8 need a decision." },
    context: [["Billing", "412 vendor bills"], ["Orders", "Purchase orders"], ["Inventory", "Delivery records"]], mode: "Draft" },
  { by: "agent", tab: "Fill cancelled slots", industry: "healthcare",
    trigger: { who: "Waitlist Backfill", at: "7:00 AM", text: "The 10:00 appointment was cancelled. Three waitlist patients match." },
    context: [["Scheduling", "Waitlist"], ["Records", "Coverage status"], ["Templates", "Invitation message"]], mode: "Draft" },
];

const AT = [0, 1500, 3500, 6200]; // ms at which each beat starts: trigger, context, plan, approved
const TOTAL = 9200; // ms one job takes
const LABELS = ["Trigger", "Context", "Plan", "Approved"];

export function EviLiveWorkspace() {
  const reduce = !!useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const [job, setJob] = useState(0);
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
    ts.push(window.setTimeout(() => setJob((j) => (j + 1) % JOBS.length), TOTAL));
    return () => ts.forEach(window.clearTimeout);
  }, [job, running]);

  const b = reduce ? 3 : beat;
  const J = JOBS[job];
  const plan = INDUSTRIES.find((i) => i.key === J.industry)!.plan;
  const agent = J.by === "agent";

  return (
    <section className="ew-sec" ref={ref} aria-labelledby="ew-h2">
      <style>{css}</style>
      <div className="ew-in">
        <div className="ew-head">
          <p className="ew-eye"><Image src="/ai/evi-symbol.png" alt="" width={16} height={16} />EVI and agents</p>
          <h2 id="ew-h2" className="ew-h2">EVI and agents prepare the work. <span>You approve the plan.</span></h2>
          <p className="ew-p">You ask EVI for some jobs. Background agents start others while you are away. Either way, EVI gathers the context and returns one plan to review. Agents start in draft mode, and nothing runs until you approve.</p>
        </div>

        <div className="ew-tabs" role="tablist" aria-label="Jobs EVI and agents do">
          {JOBS.map((j, n) => {
            const on = n === job;
            return (
              <button key={j.tab} type="button" role="tab" aria-selected={on} className={`ew-tab${on ? " on" : ""}`} onClick={() => { setJob(n); setBeat(0); }}>
                <small>{j.by === "agent" ? "Background" : "You ask"}</small>{j.tab}
                {on && !reduce && <span className="ew-bar" aria-hidden="true"><i key={job} style={{ animationDuration: `${TOTAL}ms`, animationPlayState: running ? "running" : "paused" }} /></span>}
              </button>
            );
          })}
        </div>

        <div className="ew-win" onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)} role="group" aria-label={`${J.tab}: how EVI prepares the work`}>
          <div className="ew-bar-top">
            <span className="ew-dots" aria-hidden="true"><i /><i /><i /></span>
            <span className="ew-title"><Image src="/ai/evi-symbol.png" alt="" width={16} height={16} />EVI workspace</span>
            <ol className="ew-steps" aria-label="How a job runs">
              {LABELS.map((t, n) => <li key={t} className={n < b ? "done" : n === b ? "now" : ""}>{t}</li>)}
            </ol>
          </div>

          <div className="ew-body" key={job}>
            <aside className="ew-rail">
              <span className="ew-cap">{b === 1 ? "EVI is gathering context…" : "Context from your apps"}</span>
              {J.context.map(([app, what], i) => (
                <div key={what} className={`ew-chip${b >= 1 ? " in" : ""}${b >= 3 ? " used" : ""}`} style={{ transitionDelay: b >= 1 ? `${i * 220}ms` : "0ms" }}>
                  <em>{app}</em><span>{what}</span>
                </div>
              ))}
              {J.mode && <span className="ew-mode">Agent mode: {J.mode}</span>}
            </aside>

            <div className="ew-main">
              <div className="ew-trig">
                <span className="ew-av"><Image src="/ai/evi-symbol.png" alt="" width={26} height={26} /></span>
                <div>
                  <small>{agent && <i />}{J.trigger.who}{agent ? ` · Background · ${J.trigger.at}` : ""}</small>
                  <p>{J.trigger.text}</p>
                </div>
              </div>

              <div className={`ew-plan${b >= 2 ? " in" : ""}`}>
                <div className="ew-plan-h"><b>EVI plan</b><span className="ew-risk">{plan.risk}</span></div>
                <p className="ew-intent">{plan.intent}</p>
                <ul>
                  {plan.steps.map((s, i) => (
                    <li key={s.text} className={b >= 2 ? "in" : ""} style={{ transitionDelay: b >= 2 ? `${300 + i * 380}ms` : "0ms" }}>
                      <i className="ew-box" /><span>{s.text}<small>{s.note}</small></span><em>{s.source}</em>
                    </li>
                  ))}
                </ul>
                <div className="ew-foot">
                  <span className={`ew-btns${b >= 3 ? " gone" : ""}`}><span>Dismiss</span><span>Edit</span><span className={`ew-go${b >= 3 ? " press" : ""}`}>Approve &amp; execute</span></span>
                  <span className={`ew-done${b >= 3 ? " in" : ""}`}>
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M4 8.4l2.6 2.6L12 5.6" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                    Approved by you · logged to your user ID<u>Undo</u>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <p className="ew-note">Sample data, shown for illustration.</p>
        <div className="ew-cta"><a href="/products/ai">Explore EVI and agents <svg width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg></a></div>
      </div>
    </section>
  );
}

const css = `
  @keyframes ewFill{from{width:0}to{width:100%}}
  @keyframes ewPulse{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.4;transform:scale(.7)}}
  @keyframes ewIn{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
  .ew-sec{position:relative;background:linear-gradient(180deg,#fff 0%,#F4F2FF 100%);padding:64px 0 72px;overflow:hidden}
  .ew-in{max-width:1080px;margin:0 auto;padding:0 20px}
  .ew-head{max-width:820px;margin:0 auto 26px;text-align:center}
  .ew-eye{display:inline-flex;align-items:center;gap:7px;margin:0 0 14px;padding:5px 12px;border-radius:999px;background:#EEEBFF;font-size:12px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:#3A3AC9}
  .ew-eye img{object-fit:contain}
  .ew-h2{margin:0;font-size:var(--h2-size);line-height:1.12;letter-spacing:-.03em;font-weight:700;color:#12131A;text-wrap:balance}
  .ew-h2 span{color:#4747E0}
  .ew-p{margin:14px 0 0;font-size:16.5px;line-height:1.6;color:#4B5563}
  .ew-tabs{display:flex;flex-wrap:wrap;justify-content:center;gap:8px;margin-bottom:20px}
  .ew-tab{all:unset;box-sizing:border-box;position:relative;cursor:pointer;display:inline-flex;align-items:center;gap:8px;padding:9px 18px 11px;border-radius:999px;background:#fff;box-shadow:inset 0 0 0 1px rgba(31,36,48,.12);font-size:14px;font-weight:600;color:#374151;overflow:hidden;transition:box-shadow .2s ease}
  .ew-tab small{font-size:10.5px;font-weight:700;letter-spacing:.05em;text-transform:uppercase;color:#6B7280}
  .ew-tab:hover{box-shadow:inset 0 0 0 1px rgba(71,71,224,.45)}
  .ew-tab:focus-visible{outline:3px solid #4747E0;outline-offset:2px}
  .ew-tab.on{box-shadow:inset 0 0 0 2px #4747E0;color:#12131A}
  .ew-bar{position:absolute;left:14px;right:14px;bottom:4px;height:3px;border-radius:2px;background:#E6E4F7;overflow:hidden}
  .ew-bar i{display:block;height:100%;width:0;background:#4747E0;animation:ewFill linear forwards}
  .ew-win{border-radius:20px;background:#fff;box-shadow:0 0 0 1px rgba(31,36,48,.1),0 50px 80px -48px rgba(40,30,160,.55);overflow:hidden}
  .ew-bar-top{display:flex;align-items:center;gap:14px;padding:11px 16px;background:#F7F7FB;border-bottom:1px solid rgba(31,36,48,.08)}
  .ew-dots{display:flex;gap:6px}.ew-dots i{width:10px;height:10px;border-radius:50%;background:#D9DAE3}
  .ew-title{display:inline-flex;align-items:center;gap:7px;font-size:13px;font-weight:700;color:#12131A}
  .ew-title img{object-fit:contain}
  .ew-steps{list-style:none;margin:0 0 0 auto;padding:0;display:flex;gap:6px}
  .ew-steps li{padding:4px 11px;border-radius:999px;background:#ECECF4;font-size:11.5px;font-weight:700;color:#7A8294;transition:background .3s ease,color .3s ease}
  .ew-steps li.done{background:#DDF3E6;color:#167A43}
  .ew-steps li.now{background:#4747E0;color:#fff}
  .ew-body{display:grid;grid-template-columns:230px minmax(0,1fr);min-height:410px;animation:ewIn .5s cubic-bezier(.22,1,.36,1)}
  .ew-rail{display:flex;flex-direction:column;gap:10px;padding:18px 16px;background:#FAFAFE;border-right:1px solid rgba(31,36,48,.08)}
  .ew-cap{font-size:11px;font-weight:700;letter-spacing:.05em;text-transform:uppercase;color:#7A8294}
  .ew-chip{display:grid;gap:2px;padding:10px 12px;border-radius:12px;background:#fff;box-shadow:inset 0 0 0 1px rgba(71,71,224,.28),0 10px 18px -14px rgba(71,71,224,.6);opacity:0;transform:translateX(-90px) scale(.96);transition:opacity .6s ease,transform .7s cubic-bezier(.22,1,.36,1),box-shadow .5s ease}
  .ew-chip.in{opacity:1;transform:none}
  .ew-chip.used{opacity:.55;box-shadow:inset 0 0 0 1px rgba(31,36,48,.1)}
  .ew-chip em{font-style:normal;font-size:10.5px;font-weight:700;letter-spacing:.04em;text-transform:uppercase;color:#4747E0}
  .ew-chip span{font-size:13px;font-weight:600;color:#1F2430}
  .ew-mode{margin-top:auto;align-self:flex-start;padding:4px 11px;border-radius:999px;background:#EEEBFF;font-size:11.5px;font-weight:700;color:#3A3AC9}
  .ew-main{display:flex;flex-direction:column;gap:14px;padding:18px 22px 22px;min-width:0}
  .ew-trig{display:flex;align-items:center;gap:12px;padding:12px 14px;border-radius:16px;background:#F4F2FF}
  .ew-av{flex:none;width:42px;height:42px;border-radius:50%;background:#fff;box-shadow:0 0 0 2.5px #8F7BFF;display:grid;place-items:center}
  .ew-av img{object-fit:contain}
  .ew-trig small{display:flex;align-items:center;gap:6px;font-size:11.5px;font-weight:700;color:#4B5563}
  .ew-trig small i{width:7px;height:7px;border-radius:50%;background:#1FA971;animation:ewPulse 1.4s ease-in-out infinite}
  .ew-trig p{margin:3px 0 0;font-size:14.5px;line-height:1.4;font-weight:600;color:#12131A}
  .ew-plan{flex:1;display:flex;flex-direction:column;gap:10px;padding:16px 18px;border-radius:16px;background:#fff;box-shadow:0 0 0 1px rgba(31,36,48,.1);opacity:.35;transform:translateY(8px);transition:opacity .6s ease,transform .6s ease,box-shadow .6s ease}
  .ew-plan.in{opacity:1;transform:none;box-shadow:0 0 0 1.5px rgba(71,71,224,.5),0 26px 44px -30px rgba(71,71,224,.55)}
  .ew-plan-h{display:flex;align-items:center;justify-content:space-between}
  .ew-plan-h b{font-size:12px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:#3A3AC9}
  .ew-risk{padding:3px 10px;border-radius:999px;background:#FDEFD3;font-size:11px;font-weight:700;color:#9A5B06}
  .ew-intent{margin:0;font-size:15.5px;font-weight:700;line-height:1.35;color:#12131A}
  .ew-plan ul{list-style:none;margin:0;padding:0;display:grid;gap:7px}
  .ew-plan li{display:flex;align-items:flex-start;gap:10px;padding:9px 11px;border-radius:12px;background:#F6F6FB;opacity:0;transform:translateX(14px);transition:opacity .5s ease,transform .5s ease}
  .ew-plan li.in{opacity:1;transform:none}
  .ew-plan li span{flex:1;font-size:13px;line-height:1.4;color:#1F2430}
  .ew-plan li small{display:block;font-size:11.5px;color:#7A8294}
  .ew-plan li em{font-style:normal;padding:2px 8px;border-radius:999px;background:#fff;box-shadow:inset 0 0 0 1px rgba(31,36,48,.1);font-size:10.5px;font-weight:600;color:#4B5563;white-space:nowrap}
  .ew-box{flex:none;width:16px;height:16px;margin-top:1px;border-radius:5px;background:#4747E0 url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath d='M4 8.4l2.6 2.6L12 5.6' fill='none' stroke='%23fff' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E") center / 12px no-repeat}
  .ew-foot{position:relative;margin-top:auto;min-height:36px}
  .ew-btns{position:absolute;right:0;top:0;display:flex;gap:6px;transition:opacity .35s ease}
  .ew-btns span{padding:7px 14px;border-radius:999px;font-size:12px;font-weight:700;color:#7A8294}
  .ew-btns span:nth-child(2){box-shadow:inset 0 0 0 1.5px #CFCBFF;color:#3A3AC9}
  .ew-btns .ew-go{background:#4747E0;color:#fff;transition:transform .25s ease,box-shadow .25s ease}
  .ew-btns .ew-go.press{transform:scale(.94);box-shadow:0 0 0 5px rgba(71,71,224,.25)}
  .ew-btns.gone{opacity:0}
  .ew-done{position:absolute;inset:0;display:flex;align-items:center;gap:8px;padding:0 12px;border-radius:12px;background:#22A05A;color:#fff;font-size:12.5px;font-weight:700;opacity:0;transform:translateY(6px);transition:opacity .45s ease .25s,transform .45s ease .25s}
  .ew-done.in{opacity:1;transform:none}
  .ew-done u{margin-left:auto;text-decoration:none;padding:2px 10px;border-radius:999px;background:rgba(255,255,255,.22)}
  .ew-note{margin:14px 0 0;text-align:center;font-size:11.5px;color:#7A8294}
  .ew-cta{display:flex;justify-content:center;margin-top:20px}
  .ew-cta a{display:inline-flex;align-items:center;gap:8px;padding:12px 24px;border-radius:999px;background:#4747E0;color:#fff;font-size:14.5px;font-weight:600;text-decoration:none;box-shadow:0 12px 28px -12px rgba(71,71,224,.7);transition:background .15s ease,transform .15s ease}
  .ew-cta a:hover{background:#3A3AC9;transform:translateY(-1px)}
  @media (max-width:820px){
    .ew-body{grid-template-columns:1fr;min-height:0}
    .ew-rail{flex-direction:row;flex-wrap:wrap;align-items:flex-start;border-right:0;border-bottom:1px solid rgba(31,36,48,.08)}
    .ew-cap{flex-basis:100%}
    .ew-chip{flex:1 1 140px;transform:translateY(-12px) scale(.96)}
    .ew-mode{margin-top:0}
    .ew-steps{display:none}
  }
  @media (max-width:520px){.ew-sec{padding:48px 0 56px}.ew-main{padding:14px}.ew-plan li em{display:none}}
  @media (prefers-reduced-motion:reduce){.ew-trig small i{animation:none}.ew-chip,.ew-plan,.ew-plan li,.ew-done,.ew-btns{transition:none}.ew-body{animation:none}}
`;
