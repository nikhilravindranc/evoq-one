"use client";

import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { C } from "./hcData";
import { Mark } from "./HcUi";
import { Ico, type IconName } from "./HnIcons";
import { Arrow, Head } from "./HnUi";
import { PRODUCTS } from "./hnData";

/* The solutions section, in the pattern of Tebra's: a row of pill tabs, one large card per solution with a short description, four ticked points
   and a small drawn view, and the next card peeking in from the right. Picking a tab slides to its card; swiping or scrolling the row updates
   the tab. Visitors meet solution names; the products behind them sit in a small "Powered by" line (docs/healthcare-terminology-map.md). The
   sample names and figures in the drawn views are made up. */

type Mock = () => ReactNode;

const PM: Mock = () => (
  <div className="hm">
    <div className="hm-top"><b>Today</b><span><i style={{ background: "#2064B6" }} />Dr. Shah<i style={{ background: "#0E8FA5" }} />Dr. Iyer</span></div>
    {[
      ["09:00", "Anika Rao", "Dr. Shah", "Checked in", "#2064B6"],
      ["09:30", "Vikram Nair", "Dr. Iyer", "Confirmed", "#0E8FA5"],
      ["10:15", "Sara Thomas", "Dr. Shah", "Confirmed", "#2064B6"],
      ["11:00", "Rahul Menon", "Dr. Iyer", "In consultation", "#0E8FA5"],
      ["11:45", "Leena Joseph", "Dr. Shah", "Confirmed", "#2064B6"],
    ].map(([t, n, p, s, c]) => (
      <div key={t} className="hm-row" style={{ ["--c" as string]: c }}>
        <em>{t}</em><span><b>{n}</b><small>{p}</small></span><u>{s}</u>
      </div>
    ))}
  </div>
);

const CRM: Mock = () => (
  <div className="hm">
    <div className="hm-top"><b>Enquiries</b><span>4 open</span></div>
    {[
      ["Priya Menon", "Website", "Call back about a consultation", "AK", "Today"],
      ["Rohan Das", "Referral", "Send appointment options", "SJ", "Tomorrow"],
      ["Neha Kapoor", "Phone", "Confirm the referral letter", "AK", "Wed"],
      ["Imran Sheikh", "Walk in", "Book a follow up visit", "SJ", "Thu"],
    ].map(([n, src, step, o, d]) => (
      <div key={n} className="hm-row plain">
        <span className="hm-grow"><b>{n}<i className="hm-tag">{src}</i></b><small>{step}</small></span>
        <span className="hm-own"><em>{o}</em><small>{d}</small></span>
      </div>
    ))}
  </div>
);

/* Booking and invoices, shown together because one solution holds both jobs. */
const BKc: Mock = () => (
  <div className="hm">
    <div className="hm-top"><b>Book an appointment</b><span>Dr. Shah, 30 min</span></div>
    <div className="hm-days">
      {[["Mon", "11"], ["Tue", "12"], ["Wed", "13"], ["Thu", "14"], ["Fri", "15"]].map(([d, n], i) => (
        <span key={d} className={i === 1 ? "on" : ""}><small>{d}</small><b>{n}</b></span>
      ))}
    </div>
    <div className="hm-slots">
      {["09:30", "10:00", "10:30"].map((t, i) => <span key={t} className={i === 2 ? "on" : i === 0 ? "off" : ""}>{t}</span>)}
    </div>
  </div>
);

const BLc: Mock = () => (
  <div className="hm">
    <div className="hm-top"><b>Invoices</b><span>This week</span></div>
    {[
      ["INV 1042", "Anika Rao", "2,400.00", "Paid", "ok"],
      ["INV 1043", "Vikram Nair", "1,200.00", "Due", "due"],
      ["INV 1038", "Sara Thomas", "3,600.00", "Overdue", "late"],
    ].map(([i, n, a, s, k]) => (
      <div key={i} className="hm-row plain">
        <span className="hm-grow"><b>{n}</b><small>{i}</small></span>
        <em className="hm-amt">{a}</em>
        <u className={`hm-st ${k}`}>{s}</u>
      </div>
    ))}
  </div>
);

const CP: Mock = () => (
  <div className="hm">
    <div className="hm-top"><b>Recall reminder</b><span>SMS</span></div>
    <div className="hm-seg">Patients due back</div>
    <div className="hm-bub">Hi Anika, it is time for your next check up. Reply YES and we will send open slots.</div>
    <div className="hm-stats">
      {[["Sent", "128"], ["Delivered", "125"], ["Replied", "31"]].map(([k, v]) => <span key={k}><b>{v}</b><small>{k}</small></span>)}
    </div>
  </div>
);

type Link = { label: string; href: string; aria: string };

const SOLUTION_CARDS: { tab: string; ic: IconName; desc: string; points: string[]; views: Mock[]; powered: string[]; links: Link[] }[] = [
  {
    tab: "Patient Relationships", ic: "message",
    desc: "Record every enquiry and referral with the conversation, so nothing depends on someone remembering it. Give each follow up a due date and an owner.",
    points: ["Enquiries and referrals recorded with the conversation", "Source recorded for each enquiry", "Next steps with a due date", "Follow ups with a named owner"],
    views: [CRM], powered: ["EVOQ CRM"],
    links: [{ label: "Learn more", href: "/solutions/healthcare/patient-relationships", aria: "Learn more about Patient Relationships" }],
  },
  {
    tab: "Practice Operations", ic: "clock",
    desc: "Keep provider schedules and visit details in one place. The front desk and the providers work from the same day.",
    points: ["Appointments organized by provider", "Visit details recorded by the provider", "The day's schedule in one place", "Schedules across departments and locations"],
    views: [PM], powered: ["EVOQ Practice Management"],
    links: [{ label: "Learn more", href: "/solutions/healthcare/practice-management", aria: "Learn more about Practice Operations" }],
  },
  {
    tab: "Patient Engagement", ic: "bell",
    desc: "Send email and SMS reminders and campaigns to patient segments. Track the results, and reach patients who are due back.",
    points: ["Reminders and campaigns", "Patient segments", "Results tracked", "Messages to patients who are due back"],
    views: [CP], powered: ["EVOQ Campaigns"],
    links: [{ label: "Learn more", href: "/solutions/healthcare/patient-engagement", aria: "Learn more about Patient Engagement" }],
  },
  {
    tab: "Patient Access & Payments", ic: "card",
    desc: "Let patients pick an open slot online, and raise invoices for visits with the payments recorded against them.",
    points: ["Provider availability shown for online booking", "Reminders, deposits and waitlists", "Invoices raised for visits and treatments", "Payments recorded and overdue invoices followed up"],
    views: [BKc, BLc], powered: ["EVOQ Bookings", "EVOQ Billing"],
    links: [
      { label: "Explore Bookings", href: "/products/bookings/appointments", aria: "Explore EVOQ Bookings" },
      { label: "Explore Billing", href: "/products/billing", aria: "Explore EVOQ Billing" },
    ],
  },
];

const markOf = (name: string) => PRODUCTS.find((p) => p.name === name)!.mark;

export function AppsTabs() {
  const [tab, setTab] = useState(0);
  const [rel, setRel] = useState<number[]>([]);
  const track = useRef<HTMLDivElement>(null);
  const cards = useRef<(HTMLDivElement | null)[]>([]);
  const lock = useRef(0);

  const goTo = useCallback((n: number, instant = false) => {
    setTab(n);
    const t = track.current;
    const c = cards.current[n];
    if (!t || !c) return;
    lock.current = Date.now() + 900;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pad = parseFloat(getComputedStyle(t).paddingLeft) || 0;
    // snapping is switched off for the slide so the browser does not re-aim it, then restored
    t.style.scrollSnapType = "none";
    t.scrollTo({ left: c.offsetLeft - t.offsetLeft - pad, behavior: calm || instant ? "auto" : "smooth" });
    window.setTimeout(() => { t.style.scrollSnapType = ""; }, 850);
  }, []);

  // an outcome card selects the first solution behind it and marks the others as related
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as HTMLElement).closest("[data-solutions]");
      if (!el) return;
      const idx = (el.getAttribute("data-solutions") || "").split(",").map(Number).filter((n) => n >= 0 && n < SOLUTION_CARDS.length);
      if (!idx.length) return;
      setRel(idx);
      goTo(idx[0], true);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [goTo]);

  // swiping or scrolling the row updates the tab
  useEffect(() => {
    const t = track.current;
    if (!t) return;
    let raf = 0;
    const onScroll = () => {
      if (Date.now() < lock.current) return;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        let best = 0;
        let d = Infinity;
        const pad = parseFloat(getComputedStyle(t).paddingLeft) || 0;
        cards.current.forEach((c, i) => {
          if (!c) return;
          const k = Math.abs(c.offsetLeft - t.offsetLeft - pad - t.scrollLeft);
          if (k < d) { d = k; best = i; }
        });
        setTab(best);
      });
    };
    t.addEventListener("scroll", onScroll, { passive: true });
    return () => { t.removeEventListener("scroll", onScroll); cancelAnimationFrame(raf); };
  }, []);

  const onKey = (e: KeyboardEvent) => {
    const k = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
    if (!k) return;
    e.preventDefault();
    const n = (tab + k + SOLUTION_CARDS.length) % SOLUTION_CARDS.length;
    setRel([]);
    goTo(n);
    (e.currentTarget.querySelectorAll("button")[n] as HTMLElement | undefined)?.focus();
  };

  return (
    <section id="solutions" className="hn-sec scroll-mt-24" style={{ background: "#fff" }}>
      <style>{css}</style>
      <div className="hn-wrap">
        <Head eyebrow="Solutions" title="Choose where to start." sub="Use them together as a platform, or one at a time." />
        <div className="hs-tabs" role="tablist" aria-label="Solutions" onKeyDown={onKey}>
          {SOLUTION_CARDS.map((d, n) => (
            <button key={d.tab} type="button" role="tab" id={`hs-tab-${n}`} aria-selected={n === tab} aria-controls={`hs-card-${n}`} tabIndex={n === tab ? 0 : -1} className={`hs-tab${n === tab ? " on" : ""}${rel.includes(n) && n !== tab ? " rel" : ""}`} onClick={() => { setRel([]); goTo(n); }}>
              <Ico n={d.ic} size={20} />{d.tab}
            </button>
          ))}
        </div>
      </div>
      <div className="hs-track" ref={track}>
        {SOLUTION_CARDS.map((d, n) => (
          <div key={d.tab} id={`hs-card-${n}`} role="tabpanel" aria-labelledby={`hs-tab-${n}`} ref={(el) => { cards.current[n] = el; }} className={`hs-card${n === tab ? " on" : ""}`}>
            <div className="hs-text">
              <div className="hs-title"><span><Ico n={d.ic} size={22} /></span><h3>{d.tab}</h3></div>
              <p>{d.desc}</p>
              <ul>{d.points.map((p) => <li key={p}><span><Ico n="tick" size={14} sw={3} /></span>{p}</li>)}</ul>
              <div className="hs-act">
                {d.links.map((l, i) => (
                  <a key={l.href} href={l.href} className={`hn-btn ${i === 0 ? "primary" : "ghost"}`} aria-label={l.aria} tabIndex={n === tab ? 0 : -1}>{l.label}<Arrow /></a>
                ))}
              </div>
              <p className="hs-app">
                {d.powered.map((p) => <Mark key={p} name={markOf(p)} size={20} />)}
                <span>Powered by {d.powered.join(" and ")}</span>
              </p>
            </div>
            <div className={`hs-vis${d.views.length > 1 ? " two" : ""}`} aria-hidden="true">{d.views.map((V, i) => <V key={i} />)}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

const css = `
  .hs-tabs{display:flex;flex-wrap:wrap;gap:10px;margin-top:36px}
  .hs-tab{display:inline-flex;align-items:center;gap:10px;padding:11px 20px;border-radius:16px;border:1px solid ${C.LINE};background:#fff;font-family:inherit;font-size:15.5px;font-weight:600;color:${C.SOFT};cursor:pointer;white-space:nowrap;transition:background .2s,color .2s,border-color .2s}
  .hs-tab:hover{background:${C.TINT};color:${C.NAVY}}
  .hs-tab.on{background:#E6F0FD;border-color:${C.BLUE};color:${C.NAVY}}
  .hs-tab.on svg{color:${C.BLUE}}
  .hs-tab:focus-visible{outline:3px solid ${C.BLUE};outline-offset:2px}
  .hs-tab.rel{border-color:${C.BLUE};background:${C.TINT}}
  .hs-tab.rel::after{content:"";width:7px;height:7px;border-radius:50%;background:${C.BLUE}}

  .hs-track{display:flex;gap:20px;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;margin-top:24px;padding:6px max(24px, calc((100% - 1300px) / 2 + 24px)) 24px;scroll-padding-left:max(24px, calc((100% - 1300px) / 2 + 24px))}
  .hs-track::-webkit-scrollbar{display:none}
  .hs-track::after{content:"";flex:0 0 max(1px, calc(100% - min(1000px, 84%) - 20px))}
  .hs-card{flex:0 0 min(1000px, 84%);scroll-snap-align:start;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:36px;align-items:center;padding:44px;border-radius:32px;background:linear-gradient(135deg,#F1F7FD,#E4EEFA);border:1px solid ${C.LINE};opacity:.55;transition:opacity .3s}
  .hs-card.on{opacity:1}
  .hs-title{display:flex;align-items:center;gap:12px}
  .hs-title > span{display:flex;align-items:center;justify-content:center;width:42px;height:42px;border-radius:13px;background:#fff;color:${C.BLUE};box-shadow:0 10px 20px -14px rgba(16,42,67,.5)}
  .hs-title h3{margin:0;font-family:var(--font-display),system-ui,sans-serif;font-weight:800;letter-spacing:-.02em;color:${C.NAVY}}
  .hs-card .hs-title h3{font-size:26px!important;line-height:1.2!important}
  .hs-text p{margin:16px 0 0;font-size:16.5px;line-height:1.7;color:${C.SOFT}}
  .hs-text ul{list-style:none;margin:22px 0 0;padding:0;display:grid;gap:11px}
  .hs-text li{display:flex;align-items:flex-start;gap:12px;font-size:15.5px;line-height:1.5;font-weight:600;color:${C.INK}}
  .hs-text li > span{flex:none;display:flex;align-items:center;justify-content:center;width:22px;height:22px;margin-top:1px;border-radius:50%;background:${C.BLUE};color:#fff}
  .hs-act{display:flex;flex-wrap:wrap;align-items:center;gap:12px;margin-top:28px}
  .hs-act .hn-btn{padding:12px 22px}
  .hs-text p.hs-app{display:flex;align-items:center;gap:9px;margin:16px 0 0;font-size:13.5px;line-height:1.4;font-weight:600;color:${C.SOFT}}
  .hs-vis{display:flex;justify-content:center;padding:26px;border-radius:24px;background:#fff;box-shadow:0 30px 56px -40px rgba(16,42,67,.5)}
  .hs-vis.two{flex-direction:column;align-items:center;gap:14px}

  .hm{width:100%;max-width:360px;border-radius:18px;background:#fff;box-shadow:0 0 0 1px rgba(16,42,67,.08);padding:16px 16px 14px;font-size:13px;color:${C.INK}}
  .hm-top{display:flex;align-items:center;justify-content:space-between;gap:10px;padding-bottom:12px;border-bottom:1px solid ${C.LINE}}
  .hm-top b{font-family:var(--font-display),system-ui,sans-serif;font-size:15px;color:${C.NAVY}}
  .hm-top span{display:inline-flex;align-items:center;gap:6px;font-size:11.5px;color:${C.SOFT};font-weight:600}
  .hm-top i{width:8px;height:8px;border-radius:50%;display:inline-block;margin-left:6px}
  .hm-row{display:flex;align-items:center;gap:10px;padding:9px 0 9px 10px;border-bottom:1px solid ${C.LINE};position:relative}
  .hm-row:not(.plain)::before{content:"";position:absolute;left:0;top:9px;bottom:9px;width:3px;border-radius:2px;background:var(--c)}
  .hm-row.plain{padding-left:0}
  .hm-row:last-child{border-bottom:0}
  .hm-row em{font-style:normal;font-size:12px;font-weight:700;color:${C.SOFT};min-width:38px}
  .hm-row span{display:grid;gap:1px;min-width:0}
  .hm-row b{font-size:13px;color:${C.NAVY};font-weight:700}
  .hm-row small{font-size:11.5px;color:${C.SOFT}}
  .hm-row u{text-decoration:none;margin-left:auto;padding:3px 9px;border-radius:999px;background:${C.TINT};font-size:11px;font-weight:700;color:${C.BLUE};white-space:nowrap}
  .hm-grow{flex:1}
  .hm-tag{display:inline-block;margin-left:8px;padding:1px 8px;border-radius:999px;background:#E6F0FD;color:${C.BLUE};font-style:normal;font-size:10.5px;font-weight:700}
  .hm-own{display:flex!important;align-items:center;gap:8px}
  .hm-own em{display:flex;align-items:center;justify-content:center;width:26px;height:26px;border-radius:50%;background:${C.BLUE};color:#fff;font-size:10.5px;min-width:26px}
  .hm-amt{margin-left:auto;font-size:12.5px!important;color:${C.NAVY}!important}
  .hm-st{margin-left:0!important}
  .hm-st.ok{background:#E3F6EC!important;color:#1B7A4B!important}
  .hm-st.due{background:#FFF3DD!important;color:#A15C07!important}
  .hm-st.late{background:#FDE7E7!important;color:#B42323!important}
  .hm-days{display:grid;grid-template-columns:repeat(5,1fr);gap:6px;margin-top:12px}
  .hm-days span{display:grid;gap:2px;justify-items:center;padding:8px 0;border-radius:10px;background:${C.TINT}}
  .hm-days small{font-size:10.5px;color:${C.SOFT};font-weight:600}
  .hm-days b{font-size:14px;color:${C.NAVY}}
  .hm-days .on{background:${C.BLUE}}.hm-days .on small,.hm-days .on b{color:#fff}
  .hm-slots{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-top:10px}
  .hm-slots span{padding:8px 0;border-radius:10px;text-align:center;border:1px solid ${C.LINE};font-size:12.5px;font-weight:700;color:${C.NAVY}}
  .hm-slots .on{background:${C.BLUE};border-color:${C.BLUE};color:#fff}
  .hm-slots .off{opacity:.4;text-decoration:line-through}
  .hm-seg{display:inline-block;margin-top:12px;padding:4px 12px;border-radius:999px;background:#E6F0FD;color:${C.BLUE};font-size:12px;font-weight:700}
  .hm-bub{margin-top:12px;padding:12px 14px;border-radius:16px 16px 16px 4px;background:${C.TINT};font-size:13px;line-height:1.5;color:${C.INK}}
  .hm-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:12px}
  .hm-stats span{display:grid;gap:2px;justify-items:center;padding:10px 0;border-radius:12px;border:1px solid ${C.LINE}}
  .hm-stats b{font-size:18px;color:${C.NAVY}}
  .hm-stats small{font-size:11px;color:${C.SOFT};font-weight:600}

  @media (max-width:1100px){.hs-card{grid-template-columns:1fr;align-content:start;padding:32px;flex-basis:min(720px, 88%)}.hs-track::after{flex-basis:max(1px, calc(100% - min(720px, 88%) - 20px))}}
  @media (max-width:860px){
    .hs-tabs{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;margin-right:-20px;padding-right:20px}
    .hs-tabs::-webkit-scrollbar{display:none}
    .hs-tab{flex:none;padding:9px 16px;font-size:14.5px;border-radius:999px}
    .hs-track{padding-left:20px;padding-right:20px;scroll-padding-left:20px;gap:14px}
    .hs-card{flex-basis:90%;padding:24px 20px;border-radius:24px;gap:22px}
    .hs-track::after{flex-basis:max(1px, calc(100% - 90% - 14px))}
    .hs-card .hs-title h3{font-size:22px!important}
    .hs-vis{padding:18px 12px}
  }
  @media (prefers-reduced-motion:reduce){.hs-card,.hs-tab{transition:none}}
`;
