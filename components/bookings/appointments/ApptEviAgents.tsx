"use client";
/* eslint-disable @next/next/no-img-element */

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { DEEP, INK, LINE, MIST_SOFT, MUTED, NEUTRAL, OK, PRIMARY, VIS } from "./palette";

/* Appointment Scheduling, "EVI and agents": a day calendar that fills itself. At 7:00 AM a background agent notices a cancelled
   10:00 slot, lines up the waitlist, and EVI prepares one invitation for a person to approve. Five beats play in a loop and pause
   while the section is off screen or the pointer is over the card. Initials only, no faces. Sample data. */

const WAIT = [
  { i: "PS", n: "Priya S.", t: "Most urgent" },
  { i: "DR", n: "Daniel R.", t: "Second" },
  { i: "ML", n: "Mei L.", t: "Third" },
];
const SLOTS: { h: string; who?: string; what?: string }[] = [
  { h: "9:00", who: "Sam Lee", what: "Consultation" },
  { h: "10:00" },
  { h: "11:00", who: "Ana K.", what: "Follow-up" },
  { h: "12:00", who: "Tom B.", what: "Check-up" },
  { h: "13:00" },
];
const AT = [0, 1500, 3000, 4500, 6600];
const TOTAL = 9600;

export function ApptEviAgents() {
  const ref = useRef<HTMLDivElement>(null);
  const [b, setB] = useState(0);
  const [visible, setVisible] = useState(false);
  const [hover, setHover] = useState(false);
  const reduce = !!useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const running = visible && !hover && !reduce;
  const [cycle, setCycle] = useState(0);
  useEffect(() => {
    if (!running) return;
    const ts = AT.map((ms, n) => window.setTimeout(() => setB(n), ms));
    ts.push(window.setTimeout(() => setCycle((c) => c + 1), TOTAL));
    return () => ts.forEach(window.clearTimeout);
  }, [running, cycle]);

  const beat = reduce ? 4 : b;
  const filled = beat >= 2; // the waitlist patient is in the 10:00 slot
  const sent = beat >= 4;

  return (
    <section className="ap-out ap-sec ap-white" id="evi">
      <style>{css}</style>
      <div className="ap-in ea-two">
        <div data-rv="0">
          <span className="ap-label">EVI and agents</span>
          <h2 className="ap-h2" style={{ marginTop: 14 }}>EVI and agents keep your calendar full.</h2>
          <p className="ap-lead">A background agent watches for cancellations and lines up your waitlist. EVI prepares the invitation, and a person approves it before anything is sent.</p>
          <ul className="ea-pts">
            <li><b>Quiet by default.</b> Agents run in the background and start in draft mode.</li>
            <li><b>One approval.</b> You review a single invitation, with coverage already checked.</li>
            <li><b>Undo stays available</b> after it is sent.</li>
          </ul>
          <div className="ap-ctas"><a href="/products/ai" className="ap-btn secondary">Explore EVI and agents</a></div>
        </div>

        <div className="ea-card" ref={ref} onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)} data-rv="1">
          <div className="ea-bar">
            <b>Thursday · Dr. Priya</b>
            <span className="ea-agent"><i />Waitlist Backfill · Background, 7:00 AM</span>
          </div>

          <div className="ea-body">
            <div className="ea-cal" aria-label="Day calendar, sample">
              {SLOTS.map((s) => {
                const gap = s.h === "10:00";
                return (
                  <div key={s.h} className="ea-row">
                    <span className="ea-h">{s.h}</span>
                    {s.who && <div className="ea-bk"><b>{s.who}</b><small>{s.what}</small></div>}
                    {gap && (
                      <div className={`ea-slot${filled ? " fill" : ""}${sent ? " sent" : ""}`}>
                        {!filled && <><s>Cancelled</s><small>10:00 is open</small></>}
                        {filled && !sent && <><b>Priya S.</b><small>Draft invitation</small></>}
                        {sent && <><b>Priya S.</b><small>Invitation sent</small></>}
                      </div>
                    )}
                    {!s.who && !gap && <div className="ea-free">Free</div>}
                  </div>
                );
              })}
            </div>

            <div className="ea-wait">
              <span className="ea-cap">{beat === 0 ? "Checking the waitlist…" : "Waitlist, by urgency"}</span>
              {WAIT.map((w, n) => (
                <div key={w.i} className={`ea-chip${beat >= 1 ? " in" : ""}${n === 0 && filled ? " go" : ""}`} style={{ transitionDelay: beat >= 1 ? `${n * 180}ms` : "0ms" }}>
                  <em>{w.i}</em><span><b>{w.n}</b><small>{w.t}</small></span>
                </div>
              ))}
            </div>
          </div>

          <div className={`ea-plan${beat >= 3 ? " in" : ""}${sent ? " ok" : ""}`}>
            <span className="ea-who"><img src="/ai/evi-symbol.png" alt="" width={22} height={22} />EVI</span>
            <p>{sent ? "Invitation sent, undo available" : "Invite Priya S. first, coverage verified"}</p>
            {sent
              ? <span className="ea-undo">Undo</span>
              : <span className="ea-acts"><span className="ea-ghost">Reject</span><span className={`ea-go${beat >= 4 ? " press" : ""}`}>Approve</span></span>}
          </div>
          <p className="ea-note">Sample data, shown for illustration.</p>
        </div>
      </div>
    </section>
  );
}

const css = `
  @keyframes eaPulse{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.4;transform:scale(.7)}}
  .ea-two{display:grid;grid-template-columns:minmax(0,.85fr) minmax(0,1.15fr);gap:64px;align-items:center}
  .ea-pts{list-style:none;margin:26px 0 0;padding:0;display:grid;gap:10px}
  .ea-pts li{font-size:15.5px;line-height:1.5;color:${INK};padding-left:18px;position:relative}
  .ea-pts li::before{content:"";position:absolute;left:0;top:9px;width:7px;height:7px;border-radius:50%;background:${PRIMARY}}
  .ea-pts b{font-family:var(--font-display),system-ui,sans-serif;color:${DEEP}}
  .ea-card{background:${VIS};border-radius:24px;padding:22px}
  .ea-bar{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;margin-bottom:14px}
  .ea-bar b{font-family:var(--font-display),system-ui,sans-serif;font-size:15px;color:${DEEP}}
  .ea-agent{display:inline-flex;align-items:center;gap:7px;padding:4px 11px;border-radius:999px;background:#fff;box-shadow:0 0 0 1px ${LINE};font-size:12px;font-weight:600;color:${INK}}
  .ea-agent i{width:8px;height:8px;border-radius:50%;background:${OK};animation:eaPulse 1.4s ease-in-out infinite}
  .ea-body{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1fr);gap:14px}
  .ea-cal{background:#fff;border-radius:16px;padding:6px 14px;box-shadow:0 0 0 1px ${LINE}}
  .ea-row{position:relative;display:grid;grid-template-columns:44px minmax(0,1fr);align-items:center;height:56px;border-top:1px solid ${LINE}}
  .ea-row:first-child{border-top:0}
  .ea-h{font-size:12px;font-weight:600;color:${NEUTRAL}}
  .ea-bk,.ea-slot,.ea-free{display:grid;gap:1px;padding:7px 12px;border-radius:10px;min-height:40px;align-content:center}
  .ea-bk{background:${MIST_SOFT};box-shadow:inset 3px 0 0 ${PRIMARY}}
  .ea-bk b,.ea-slot b{font-family:var(--font-display),system-ui,sans-serif;font-size:13px;color:${DEEP}}
  .ea-bk small,.ea-slot small{font-size:11.5px;color:${MUTED}}
  .ea-free{font-size:12px;color:${NEUTRAL};box-shadow:inset 0 0 0 1px ${LINE}}
  .ea-slot{border:1.5px dashed #C9A28A;background:#FBF3EE;transition:background .5s ease,border-color .5s ease,box-shadow .5s ease}
  .ea-slot s{font-size:12.5px;font-weight:600;color:#9A5B3C}
  .ea-slot.fill{border:1.5px dashed #D9A441;background:#FFF6DE}
  .ea-slot.sent{border:1.5px solid ${OK};background:#E6F5EC;box-shadow:inset 3px 0 0 ${OK}}
  .ea-wait{display:grid;gap:8px;align-content:start}
  .ea-cap{font-size:11px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:${NEUTRAL}}
  .ea-chip{display:flex;align-items:center;gap:10px;padding:9px 12px;border-radius:12px;background:#fff;box-shadow:0 0 0 1px ${LINE};opacity:0;transform:translateX(22px);transition:opacity .5s ease,transform .6s cubic-bezier(.22,1,.36,1)}
  .ea-chip.in{opacity:1;transform:none}
  .ea-chip.go{transform:translate(-132px,-84px) scale(.9);opacity:0;transition:opacity .5s ease .25s,transform .8s cubic-bezier(.22,1,.36,1)}
  .ea-chip em{flex:none;width:30px;height:30px;border-radius:50%;background:${MIST_SOFT};color:${PRIMARY};display:grid;place-items:center;font-style:normal;font-size:12px;font-weight:800}
  .ea-chip b{display:block;font-size:13px;color:${DEEP}}.ea-chip small{display:block;font-size:11.5px;color:${MUTED}}
  .ea-plan{display:flex;flex-wrap:wrap;align-items:center;gap:10px 12px;margin-top:14px;padding:12px 16px;border-radius:16px;background:#fff;box-shadow:0 0 0 1px ${LINE};opacity:.35;transform:translateY(6px);transition:opacity .5s ease,transform .5s ease,background .4s ease}
  .ea-plan.in{opacity:1;transform:none;box-shadow:0 0 0 1.5px ${PRIMARY},0 20px 34px -26px rgba(30,45,34,.5)}
  .ea-plan.ok{background:#E6F5EC;box-shadow:0 0 0 1.5px ${OK}}
  .ea-who{display:inline-flex;align-items:center;gap:6px;font-family:var(--font-display),system-ui,sans-serif;font-size:11px;font-weight:700;letter-spacing:.07em;text-transform:uppercase;color:${PRIMARY}}
  .ea-who img{width:22px;height:22px;object-fit:contain;border-radius:50%;background:#fff;padding:3px;box-sizing:border-box;box-shadow:0 0 0 1.5px rgba(78,111,88,.5)}
  .ea-plan p{margin:0;flex:1;min-width:180px;font-size:14px;font-weight:600;color:${DEEP}}
  .ea-acts{display:flex;gap:6px}
  .ea-acts span,.ea-undo{padding:6px 14px;border-radius:8px;font-size:12.5px;font-weight:700}
  .ea-ghost{color:${MUTED};box-shadow:inset 0 0 0 1px ${LINE}}
  .ea-go{background:${PRIMARY};color:#fff;transition:transform .25s ease,box-shadow .25s ease}
  .ea-go.press{transform:scale(.94);box-shadow:0 0 0 5px rgba(78,111,88,.25)}
  .ea-undo{color:${OK};box-shadow:inset 0 0 0 1px ${OK}}
  .ea-note{margin:12px 0 0;text-align:center;font-size:11.5px;color:${NEUTRAL}}
  @media (max-width:980px){.ea-two{grid-template-columns:minmax(0,1fr);gap:36px}}
  @media (max-width:640px){
    .ea-card{padding:14px}
    .ea-body{grid-template-columns:minmax(0,1fr)}
    .ea-chip{transform:translateY(10px)}
    .ea-chip.go{transform:translateY(-40px) scale(.9)}
  }
  @media (prefers-reduced-motion:reduce){.ea-agent i{animation:none}.ea-chip,.ea-chip.go,.ea-plan,.ea-slot{transition:none}}
`;
