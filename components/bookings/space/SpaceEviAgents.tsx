"use client";
/* eslint-disable @next/next/no-img-element */

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { DEEP, ERR, INK, LINE, MUTED, NEUTRAL, OK, PRIMARY, SAND } from "./palette";

/* Space & Room Reservations, "EVI and agents": a room availability grid. A background agent finds two bookings that overlap in
   Hall A and outlines them in red. EVI proposes moving one to Room C, and when a person approves, the bar slides across to its
   new room. Five beats loop, pausing while the section is off screen or the pointer is over the card. Sample data. */

const COLS = ["9:00", "10:00", "11:00", "12:00", "13:00", "14:00"];
const ROOMS = ["Room A", "Hall A", "Room C", "Room D"];
const ROW = 58; // px per room row
const HEAD = 30; // px for the time header

type Bar = { id: string; room: number; lane?: 0 | 1; from: number; to: number; t: string };
const BARS: Bar[] = [
  { id: "board", room: 0, from: 9, to: 11, t: "Board review" },
  { id: "offsite", room: 1, lane: 0, from: 9, to: 11, t: "Team offsite" },
  { id: "workshop", room: 1, lane: 1, from: 10, to: 12, t: "Client workshop" },
  { id: "training", room: 2, from: 12, to: 14, t: "Training" },
  { id: "interview", room: 3, from: 9, to: 10, t: "Interview" },
  { id: "demo", room: 3, from: 11, to: 13, t: "Product demo" },
];
const AT = [0, 1500, 3200, 4900, 6800]; // scan, flag, plan, approve, receipt
const TOTAL = 9800;

export function SpaceEviAgents() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = !!useReducedMotion();
  const [b, setB] = useState(0);
  const [cycle, setCycle] = useState(0);
  const [visible, setVisible] = useState(false);
  const [hover, setHover] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const running = visible && !hover && !reduce;
  useEffect(() => {
    if (!running) return;
    const ts = AT.map((ms, n) => window.setTimeout(() => setB(n), ms));
    ts.push(window.setTimeout(() => setCycle((c) => c + 1), TOTAL));
    return () => ts.forEach(window.clearTimeout);
  }, [running, cycle]);

  const beat = reduce ? 4 : b;
  const flagged = beat >= 1 && beat < 4;
  const moved = beat >= 4;

  const place = (x: Bar) => {
    const isMoving = x.id === "workshop";
    const room = isMoving && moved ? 2 : x.room;
    const top = HEAD + room * ROW + (x.lane === undefined || (isMoving && moved) ? 16 : x.lane === 0 ? 5 : 30);
    return { top, left: `${((x.from - 9) / 6) * 100}%`, width: `calc(${((x.to - x.from) / 6) * 100}% - 4px)` };
  };

  return (
    <section className="sr-out sr-sec ai" id="ai">
      <style>{css}</style>
      <div className="sr-in ea-two">
        <div data-rv="0">
          <span className="sr-label">EVI and agents</span>
          <h2 className="sr-h2" style={{ marginTop: 14 }}>EVI and agents catch the clash before your visitors do.</h2>
          <p className="sr-lead">A background agent checks every booking for overlaps and blocked rooms. EVI proposes the fix, and a person approves it before anything moves.</p>
          <ul className="ea-pts">
            <li><b>Agents watch quietly.</b> They start in draft mode and flag only real conflicts.</li>
            <li><b>EVI explains the change,</b> with the room, the reason and the impact.</li>
            <li><b>Approve once.</b> The booking moves and the organiser is told. Undo stays available.</li>
          </ul>
          <div className="sr-ctas"><a href="/products/ai" className="sr-btn secondary">Explore EVI and agents</a></div>
        </div>

        <div className="ea-card" ref={ref} onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)} data-rv="1">
          <div className="ea-bar">
            <b>Friday · all rooms</b>
            <span className="ea-agent"><i />Room Conflict Monitor · Background, 8:10 AM</span>
          </div>

          <div className="ea-scroll">
            <div className="ea-grid" style={{ height: HEAD + ROOMS.length * ROW }} aria-label="Room availability grid, sample">
              <div className="ea-head">{COLS.map((c) => <span key={c}>{c}</span>)}</div>
              {ROOMS.map((r, i) => (
                <div key={r} className="ea-room" style={{ top: HEAD + i * ROW, height: ROW }}><span>{r}</span><div className="ea-cells">{COLS.map((c) => <i key={c} />)}</div></div>
              ))}
              <div className="ea-bars">
                {BARS.map((x) => {
                  const clash = flagged && (x.id === "offsite" || x.id === "workshop");
                  const isMoving = x.id === "workshop";
                  return (
                    <div key={x.id} className={`ea-bar-b${clash ? " clash" : ""}${isMoving && moved ? " moved" : ""}${isMoving && beat === 3 ? " pick" : ""}`} style={place(x)}>
                      {x.t}
                    </div>
                  );
                })}
                {flagged && <span className="ea-flag" style={{ top: HEAD + ROW + 55, left: `${(1 / 6) * 100}%` }}>Overlap 10:00 to 11:00</span>}
              </div>
            </div>
          </div>

          <div className={`ea-plan${beat >= 2 ? " in" : ""}${moved ? " ok" : ""}`}>
            <span className="ea-who"><img src="/ai/evi-symbol.png" alt="" width={22} height={22} />EVI</span>
            <div className="ea-msg">
              <p>{moved ? "Client workshop moved to Room C, organiser told" : "Hall A is blocked Friday morning, so I suggest Room C, same capacity"}</p>
              {!moved && <small>Move Client workshop to Room C, 10:00 to 12:00 · Tell the organiser</small>}
            </div>
            {moved
              ? <span className="ea-undo">Undo</span>
              : <span className="ea-acts"><span className="ea-ghost">Edit</span><span className={`ea-go${beat === 3 ? " press" : ""}`}>Approve</span></span>}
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
  .ea-card{background:#F3E8D8;border-radius:24px;padding:22px;min-width:0}
  .ea-bar{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;margin-bottom:14px}
  .ea-bar b{font-family:var(--font-display),system-ui,sans-serif;font-size:15px;color:${DEEP}}
  .ea-agent{display:inline-flex;align-items:center;gap:7px;padding:4px 11px;border-radius:999px;background:#fff;box-shadow:0 0 0 1px ${LINE};font-size:12px;font-weight:600;color:${INK}}
  .ea-agent i{width:8px;height:8px;border-radius:50%;background:${OK};animation:eaPulse 1.4s ease-in-out infinite}
  .ea-scroll{overflow-x:auto;border-radius:16px;background:#fff;box-shadow:0 0 0 1px ${LINE}}
  .ea-grid{position:relative;min-width:560px;padding:0 12px 0 70px}
  .ea-head{position:absolute;left:70px;right:12px;top:0;height:30px;display:grid;grid-template-columns:repeat(6,1fr);align-items:center}
  .ea-head span{font-size:11.5px;font-weight:600;color:${NEUTRAL}}
  .ea-room{position:absolute;left:0;right:0;border-top:1px solid ${LINE}}
  .ea-room>span{position:absolute;left:14px;top:0;height:100%;display:flex;align-items:center;font-size:12.5px;font-weight:600;color:${DEEP}}
  .ea-cells{position:absolute;left:70px;right:12px;top:0;bottom:0;display:grid;grid-template-columns:repeat(6,1fr)}
  .ea-cells i{border-left:1px dashed ${LINE}}
  .ea-bars{position:absolute;left:70px;right:12px;top:0;bottom:0}
  .ea-bar-b{position:absolute;height:24px;padding:0 9px;border-radius:7px;background:#F3E3D7;box-shadow:inset 3px 0 0 ${PRIMARY};display:flex;align-items:center;font-size:11.5px;font-weight:600;color:${DEEP};white-space:nowrap;overflow:hidden;transition:top .9s cubic-bezier(.22,1,.36,1),box-shadow .4s ease,background .4s ease}
  .ea-bar-b.clash{background:#FDE7E7;box-shadow:inset 0 0 0 1.5px ${ERR}}
  .ea-bar-b.pick{box-shadow:inset 0 0 0 1.5px ${PRIMARY},0 0 0 4px rgba(180,88,58,.2)}
  .ea-bar-b.moved{background:#E6F5EC;box-shadow:inset 3px 0 0 ${OK}}
  .ea-flag{position:absolute;padding:2px 9px;border-radius:999px;background:${ERR};color:#fff;font-size:10.5px;font-weight:700;white-space:nowrap;animation:eaPop .4s ease both}
  @keyframes eaPop{from{opacity:0;transform:translateY(4px)}to{opacity:1;transform:none}}
  .ea-plan{display:flex;flex-wrap:wrap;align-items:center;gap:10px 12px;margin-top:14px;padding:12px 16px;border-radius:16px;background:#fff;box-shadow:0 0 0 1px ${LINE};opacity:.35;transform:translateY(6px);transition:opacity .5s ease,transform .5s ease,background .4s ease}
  .ea-plan.in{opacity:1;transform:none;box-shadow:0 0 0 1.5px ${PRIMARY},0 20px 34px -26px rgba(59,42,34,.5)}
  .ea-plan.ok{background:#E6F5EC;box-shadow:0 0 0 1.5px ${OK}}
  .ea-who{display:inline-flex;align-items:center;gap:6px;font-family:var(--font-display),system-ui,sans-serif;font-size:11px;font-weight:700;letter-spacing:.07em;text-transform:uppercase;color:${PRIMARY}}
  .ea-who img{width:22px;height:22px;object-fit:contain;border-radius:50%;background:#fff;padding:3px;box-sizing:border-box;box-shadow:0 0 0 1.5px ${SAND}}
  .ea-msg{flex:1;min-width:200px}
  .ea-msg p{margin:0;font-size:14px;font-weight:600;line-height:1.4;color:${DEEP}}
  .ea-msg small{display:block;margin-top:2px;font-size:12px;color:${MUTED}}
  .ea-acts{display:flex;gap:6px}
  .ea-acts span,.ea-undo{padding:6px 14px;border-radius:8px;font-size:12.5px;font-weight:700}
  .ea-ghost{color:${MUTED};box-shadow:inset 0 0 0 1px ${LINE}}
  .ea-go{background:${PRIMARY};color:#fff;transition:transform .25s ease,box-shadow .25s ease}
  .ea-go.press{transform:scale(.94);box-shadow:0 0 0 5px rgba(180,88,58,.25)}
  .ea-undo{color:${OK};box-shadow:inset 0 0 0 1px ${OK}}
  .ea-note{margin:12px 0 0;text-align:center;font-size:11.5px;color:${NEUTRAL}}
  @media (max-width:980px){.ea-two{grid-template-columns:minmax(0,1fr);gap:36px}}
  @media (max-width:640px){.ea-card{padding:14px}}
  @media (prefers-reduced-motion:reduce){.ea-agent i,.ea-flag{animation:none}.ea-bar-b,.ea-plan{transition:none}}
`;
