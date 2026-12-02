"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { EnquiriesFlowScreen } from "./HnScreens";
import { AskEviScreen, CalendarScreen, CampaignAudienceScreen, ConversionScreen, FollowUpsScreen, OnlineBookingScreen, PatientRecordScreen } from "./HnScreensMore";
import { Ico, type IconName } from "./HnIcons";
import { T, SURFACE } from "./hnTheme";

/* The feature section (docs/healthcare-landing-plan.md, section 4), in the approved vertical list and visual layout: a list of the eight
   features on the left (the chosen one opens its description) and its app screen on the right with two floating cards. Eight features, all from the EVOQ demo app, AI last (the only tab on the deep
   panel). Agents are described as the app describes them: they surface items for review and never change a record until a person approves. */

export type Feature = { tab: string; title: string; desc: string; points: string[]; chip: string; card: { face?: string; t: string; s: string }; screen: () => ReactNode };

export const FEATURES: Feature[] = [
  {
    tab: "Calendar", title: "Calendar", desc: "Schedule providers and rooms side by side, and track patients from arrival to completion.",
    points: ["Day, week and month views", "Providers and rooms side by side", "Patient flow from scheduled to completed", "Gaps, cancellations and no shows flagged for review"],
    chip: "Dr. Rao is free from 11:30 AM to 1:30 PM", card: { face: "sarah", t: "Sarah Johnson", s: "Waiting 12 min" }, screen: () => <CalendarScreen />,
  },
  {
    tab: "Online booking", title: "Online booking", desc: "Let patients book themselves from a page on your website, with times that follow your rules.",
    points: ["Services and the providers who offer them", "Times follow working hours, provider days and time off", "Notice needed and how far ahead people can book", "Bookings appear in Calendar and Patients like any appointment"],
    chip: "7 services people can book", card: { t: "Add to your website", s: "Paste a short snippet" }, screen: () => <OnlineBookingScreen />,
  },
  {
    tab: "Patient records", title: "Patient records", desc: "The visit history, notes, consent, photos and treatment plan sit together on the patient's record.",
    points: ["Alerts and medical information on file", "Signed consent and forms", "Treatment plans with the steps completed", "Clinical notes written inside the visit"],
    chip: "Signed consent on file", card: { t: "Treatment plan", s: "3 of 6 steps completed" }, screen: () => <PatientRecordScreen />,
  },
  {
    tab: "Enquiries", title: "Enquiries", desc: "Record enquiries from any source with a status, an owner and a next follow up date.",
    points: ["Website form, phone, walk in, referral, social media, campaign and online booking", "List, board and flow views", "Status from new to appointment booked", "Overdue follow ups flagged in the list"],
    chip: "12 follow-ups overdue", card: { t: "23% enquiry to appointment", s: "48 enquiries, last 90 days" }, screen: () => <EnquiriesFlowScreen />,
  },
  {
    tab: "Follow ups", title: "Follow ups", desc: "Assign overdue and upcoming follow ups, and close them out from a list.",
    points: ["Due today, overdue, upcoming and completed", "Post-treatment, routine review, treatment continuation and recall", "Assigned to a team member", "Open the patient, schedule an appointment or mark complete"],
    chip: "Assigned to Dr. Rao, Tom Reyes and Dr. Patel", card: { t: "3 due today", s: "2 overdue, 5 upcoming" }, screen: () => <FollowUpsScreen />,
  },
  {
    tab: "Campaigns", title: "Campaigns", desc: "Plan email and SMS campaigns, and check who is eligible before you schedule.",
    points: ["Audience filters with an eligibility preview", "Campaigns go to people who agreed to hear from you", "Drafts, scheduled and run states", "Messages sent through your own email and SMS provider"],
    chip: "Only people who agreed to marketing", card: { t: "14 left out", s: "No marketing consent recorded" }, screen: () => <CampaignAudienceScreen />,
  },
  {
    tab: "Analytics", title: "Analytics", desc: "Reports that answer a question, with a note under the figure on how it is worked out.",
    points: ["Clinic, patients, acquisition, services, capacity and financials", "Enquiry to appointment conversion by source, service and campaign", "Date range and location filters", "Nothing shown that the records cannot support"],
    chip: "38 enquiries in 30 days", card: { t: "Campaign enquiries", s: "4 of 7 booked, 57%" }, screen: () => <ConversionScreen />,
  },
  {
    tab: "AI", title: "AI", desc: "Ask EVI about today's schedule, waiting patients and follow ups, and let agents surface items for your team to review.",
    points: ["Ask EVI summarizes documented records and does not diagnose or recommend treatment", "Six agents: Follow up, Appointment, Recall, Visit Preparation, No show and Practice Insights", "Agents surface items for review", "Nothing changes until a person approves it"],
    chip: "Documented facts", card: { t: "6 agents enabled", s: "Surface items for review" }, screen: () => <AskEviScreen />,
  },
];

const SPARK = (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z" /><path d="M18 15l.8 2.2L21 18l-2.2.8L18 21l-.8-2.2L15 18l2.2-.8z" /></svg>
);
const ICON: Record<string, IconName | "spark"> = { Calendar: "calendar", "Online booking": "clock", "Patient records": "visit", Enquiries: "message", "Follow ups": "refresh", Campaigns: "bell", Analytics: "chart", AI: "spark" };
const FIcon = ({ tab }: { tab: string }) => (ICON[tab] === "spark" ? SPARK : <Ico n={ICON[tab] as IconName} size={20} />);

export function HnFeatures() {
  const [n, setN] = useState(0);
  const [hold, setHold] = useState(false);
  const [seen, setSeen] = useState(false);
  const list = useRef<HTMLDivElement>(null);
  const sec = useRef<HTMLElement>(null);

  // the features play one after the other, a few seconds each; the cycle waits while the section is off screen or the visitor is pointing at it
  useEffect(() => {
    const el = sec.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const f = FEATURES[n];
  const ai = n === FEATURES.length - 1;

  function pick(i: number) {
    setN(i);
    const el = list.current?.children[i] as HTMLElement | undefined;
    const box = list.current;
    if (el && box && box.scrollWidth > box.clientWidth) box.scrollTo({ left: el.offsetLeft - 12, behavior: "smooth" });
  }
  function onKey(e: KeyboardEvent) {
    const k = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" ? -1 : e.key === "Home" ? -99 : e.key === "End" ? 99 : 0;
    if (!k) return;
    e.preventDefault();
    const next = k === -99 ? 0 : k === 99 ? FEATURES.length - 1 : (n + k + FEATURES.length) % FEATURES.length;
    pick(next);
    (list.current?.children[next] as HTMLElement | undefined)?.focus();
  }

  return (
    <section id="features" ref={sec} className="hn-sec scroll-mt-24" style={{ background: "#fff" }}>
      <style>{css}</style>
      <div className="hn-wrap">
        <h2 className="hn-h2" style={{ maxWidth: 760, textWrap: "balance" }}>Calendar, follow ups, campaigns and reports for your team.</h2>
        <div className="hx-rule" />
        <div className={`hx-grid${hold || !seen ? " hold" : ""}`} onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)} onFocus={() => setHold(true)} onBlur={() => setHold(false)}>
          <div className="hx-list" role="tablist" aria-orientation="vertical" aria-label="Features" ref={list} onKeyDown={onKey}>
            {FEATURES.map((x, i) => (
              <button key={x.tab} type="button" role="tab" id={`hx-tab-${i}`} aria-selected={i === n} aria-controls="hx-panel" tabIndex={i === n ? 0 : -1} className={i === n ? "on" : ""} onClick={() => pick(i)}>
                <span className="ic"><FIcon tab={x.tab} /></span>
                <span className="tx"><b>{x.tab}</b>{i === n ? <small>{x.desc}</small> : null}</span>
                {i === n ? <span className="bar" aria-hidden="true"><i key={n} onAnimationEnd={() => pick((n + 1) % FEATURES.length)} /></span> : null}
              </button>
            ))}
          </div>
          <p className="hx-mob" aria-hidden="true">{f.desc}</p>
          <div className={`hx-vis${ai ? " deep" : ""}`} id="hx-panel" role="tabpanel" aria-labelledby={`hx-tab-${n}`} key={f.tab}>
            <span className="hx-gridbg" aria-hidden="true" />
            <div className="hx-screen">{f.screen()}</div>
            <div className="hx-fl g1"><span>{f.chip}</span></div>
            <div className="hx-fl g2">{f.card.face ? <Image src={`/healthcare/avatars/${f.card.face}.jpg`} alt="" width={30} height={30} className="hx-face" /> : null}<span><b>{f.card.t}</b><small>{f.card.s}</small></span></div>
          </div>
        </div>
      </div>
    </section>
  );
}

const css = `
  .hx-rule{height:0;border-top:2px dotted #D6DEE4;margin:28px 0 30px}
  .hx-grid{display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.4fr);gap:36px;align-items:stretch}
  .hx-list{display:grid;align-content:start;gap:6px}
  .hx-list button{position:relative;overflow:hidden;display:flex;gap:14px;align-items:flex-start;width:100%;padding:14px 16px;border:0;border-radius:16px;background:transparent;font-family:inherit;text-align:left;cursor:pointer;color:${T.soft};transition:background .2s}
  .hx-list button:hover{background:#F6F9FB}
  .hx-list button.on{background:#F1F5F7;color:${T.navy};box-shadow:0 1px 0 rgba(16,42,67,.06),inset 0 0 0 1px rgba(16,42,67,.05)}
  .hx-list button:focus-visible{outline:3px solid ${T.blue};outline-offset:2px}
  .hx-list .ic{display:grid;place-items:center;width:34px;height:34px;border-radius:10px;flex:none;color:${T.slate}}
  .hx-list .on .ic{background:#fff;color:${T.blue};box-shadow:0 4px 12px -6px rgba(16,42,67,.4)}
  .hx-list .tx{display:grid;gap:6px;padding-top:6px}.hx-list b{font-size:16px;font-weight:600}.hx-list small{font-size:14px;line-height:1.55;color:${T.soft}}
  .hx-list .bar{position:absolute;left:16px;right:16px;bottom:0;height:3px;border-radius:3px;background:rgba(32,100,182,.14);overflow:hidden}
  .hx-list .bar i{display:block;width:100%;height:100%;background:${T.blue};transform:scaleX(0);transform-origin:left;animation:hxFill 6s linear forwards}
  .hx-grid.hold .bar i{animation-play-state:paused}
  @keyframes hxFill{to{transform:scaleX(1)}}
  .hx-mob{display:none}
  .hx-vis{position:relative;display:grid;place-items:center;padding:76px 28px 56px;border-radius:32px;background:linear-gradient(160deg,#F1F5F7,#E8F0F6);box-shadow:inset 0 0 0 1px rgba(16,42,67,.05);overflow:hidden;transition:background .3s}
  .hx-vis.deep{background:${SURFACE.deep};box-shadow:none}
  .hx-gridbg{position:absolute;inset:0;opacity:.6;background-image:linear-gradient(rgba(16,42,67,.05) 1px,transparent 1px),linear-gradient(90deg,rgba(16,42,67,.05) 1px,transparent 1px);background-size:36px 36px}
  .hx-vis.deep .hx-gridbg{opacity:.5;background-image:linear-gradient(rgba(255,255,255,.07) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.07) 1px,transparent 1px)}
  .hx-screen{position:relative;z-index:1;width:min(100%,640px)}
  /* inside the panel each screen shows its essentials, so the section stays short */
  .hx-screen .sk-seg,.hx-screen .sk-list,.hx-screen .sk-tabs,.hx-screen .sk-figs small,.hx-screen .sk-rules+.sk-sub,.hx-screen .sk-head small{display:none}
  .hx-screen .sk-tbl tbody tr:nth-child(n+5){display:none}
  .hx-screen section[aria-label="Before this appointment"] .sk-check{display:none}
  .hx-fl{position:absolute;z-index:2;display:flex;align-items:center;gap:10px;padding:10px 14px;border-radius:16px;background:rgba(255,255,255,.94);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);box-shadow:0 14px 34px rgba(16,42,67,.2),inset 0 0 0 1px rgba(255,255,255,.8);font-size:13px;color:${T.slate}}
  .hx-fl span{display:grid}.hx-fl b{font-size:13.5px;color:${T.navy}}.hx-fl small{font-size:12px;color:${T.soft}}
  .hx-fl.g1{left:18px;top:18px;max-width:270px;line-height:1.35}
  .hx-fl.g2{right:18px;bottom:18px}
  .hx-face{border-radius:50%;object-fit:cover;flex:none}
  @media (prefers-reduced-motion:no-preference){.hx-screen{animation:hxIn .3s ease both}@keyframes hxIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}}
  @media (prefers-reduced-motion:reduce){.hx-list .bar i{animation:none;transform:scaleX(1)}}
  @media (max-width:1000px){
    .hx-grid{grid-template-columns:1fr;gap:18px}
    .hx-list{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none;padding:2px 2px 6px}
    .hx-list::-webkit-scrollbar{display:none}
    .hx-list button{flex:none;width:auto;align-items:center;padding:10px 16px 12px 10px;border-radius:999px;background:#F6F9FB}
    .hx-list .bar{left:14px;right:14px;bottom:3px}
    .hx-list .tx{padding-top:0}.hx-list .tx small{display:none}
    .hx-mob{display:block;margin:0;font-size:15.5px;line-height:1.6;color:${T.slate}}
    .hx-vis{padding:72px 12px 52px;border-radius:26px}
    .hx-fl.g1{left:10px;top:10px;max-width:220px}.hx-fl.g2{right:10px;bottom:10px}
  }
`;
