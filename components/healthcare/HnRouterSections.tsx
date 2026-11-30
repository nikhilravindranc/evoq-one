import type { ReactNode } from "react";
import { C } from "./hcData";
import { Ico, type IconName } from "./HnIcons";
import { Arrow, Head } from "./HnUi";
import { Av } from "./HnFaces";

/* The router sections that are not interactive: the patient's path, the outcomes and how it starts. All content is audience neutral. The journey
   shows each stop as a small view of the app doing that step. The people in the views are stock portraits and the names are made up. */

/* The small views, one per stop. */
const VIEWS: Record<string, () => ReactNode> = {
  Enquiry: () => (
    <>
      <div className="hv-r"><Av who="priya" /><span><b>Priya Menon</b><small>Consultation call</small></span></div>
      <div className="hv-r"><Av who="desk" size={20} /><small>Due today</small><u>Website</u></div>
    </>
  ),
  Booking: () => (
    <>
      <div className="hv-r"><Av who="doctor" /><span><b>Dr. Shah</b><small>30 minute visit</small></span></div>
      <div className="hv-sl"><i>10:00</i><i className="on">10:30</i><i>11:00</i></div>
    </>
  ),
  Visit: () => (
    <>
      <div className="hv-r"><Av who="anika" /><span><b>09:00 Anika Rao</b><small>Dr. Shah</small></span></div>
      <div className="hv-r"><small>Recorded</small><u className="ok">Checked in</u></div>
    </>
  ),
  Payment: () => (
    <>
      <div className="hv-r"><Av who="vikram" /><span><b>Vikram Nair</b><small>INV 1043</small></span></div>
      <div className="hv-r"><b className="hv-amt">1,200.00</b><u className="ok">Paid</u></div>
    </>
  ),
  Reminder: () => (
    <>
      <div className="hv-r"><Av who="anika" /><small>SMS to Anika Rao</small></div>
      <div className="hv-bub">Hi Anika, it is time for your next check up.</div>
    </>
  ),
  "Follow up": () => (
    <>
      <div className="hv-r"><Av who="priya" /><span><b>Priya Menon</b><small>Referral follow up</small></span></div>
      <div className="hv-r"><Av who="desk" size={20} /><small>Due Thursday</small><u>Open</u></div>
    </>
  ),
};

const STOPS: { n: string; d: string; app: string }[] = [
  { n: "Enquiry", d: "Recorded with the conversation and the next step.", app: "Patient Relationships" },
  { n: "Booking", d: "The patient picks an open slot online.", app: "Bookings" },
  { n: "Visit", d: "Provider schedule and visit details.", app: "Practice Management" },
  { n: "Payment", d: "Invoice raised, payment recorded.", app: "Billing" },
  { n: "Reminder", d: "Email and SMS reach patients due back.", app: "Campaigns" },
  { n: "Follow up", d: "Each follow up has a due date and a named owner.", app: "Patient Relationships" },
];

/* Result-led titles that do not start with "Patient" or "Practice" (so they cannot be mistaken for solution names). The older names stay inside the
   descriptions for search. "sol" lists the solution tabs behind each outcome, first one selected: 0 Patient Relationships, 1 Practice Operations,
   2 Patient Engagement, 3 Patient Access & Payments. */
const OUTCOMES: { t: string; d: string; ic: IconName; ink: string; tile: string; sol: number[] }[] = [
  { t: "Turn enquiries into appointments.", d: "Improve patient acquisition by turning more enquiries and referrals into consultations and appointments.", ic: "userplus", ink: "#2064B6", tile: "#E8F1FA", sol: [0, 2, 3] },
  { t: "Keep patients coming back.", d: "Improve patient retention with follow ups sent on schedule, relevant communication and tracked return visits.", ic: "heart", ink: "#2F8A7F", tile: "#E7F7F5", sol: [0, 2] },
  { t: "Run a smoother day.", d: "Raise practice efficiency by coordinating appointments, providers, services and daily activity.", ic: "calendar", ink: "#0E8FA5", tile: "#E5F8FB", sol: [1, 3] },
  { t: "Book online and collect payments.", d: "Handle appointments and payments: patients book online. Your team raises invoices and records payments.", ic: "card", ink: "#31465A", tile: "#EAEFF3", sol: [3, 1] },
  { t: "Follow referrals to the first visit.", d: "Referrals from departments and locations are recorded with the source and the next step, then tracked to the first appointment.", ic: "visit", ink: "#5B4BD5", tile: "#ECE8FB", sol: [0, 1] },
  { t: "See what is working.", d: "Know where enquiries come from, and how reminders and campaigns performed.", ic: "chart", ink: "#0F766E", tile: "#DDF5F0", sol: [0, 2] },
];

export function Journey() {
  return (
    <section id="journey" className="hn-sec hn-jsec scroll-mt-24">
      <style>{css}</style>
      <div className="hn-wrap">
        <Head eyebrow="Journey" title="From the first enquiry to the return visit." />
        <ol className="hn-jst">
          {STOPS.map((s, i) => (
            <li key={s.n}>
              <div className="hn-jt">
                <div className="hn-jh"><span className="hn-jnum">{i + 1}</span><b>{s.n}</b></div>
                <p>{s.d}</p>
                <div className="hv" aria-hidden="true">{VIEWS[s.n]()}</div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Outcomes() {
  return (
    <section id="outcomes" className="hn-sec scroll-mt-24" style={{ background: C.TINT }}>
      <div className="hn-wrap">
        <Head eyebrow="Healthcare outcomes" title="What would you like to improve?" />
        <div className="hn-ob">
          {OUTCOMES.map((o) => (
            <a key={o.t} href="#solutions" data-solutions={o.sol.join(",")} className="hn-oc" style={{ ["--oc" as string]: o.ink }}>
              <span className="hn-oi" style={{ background: o.tile, color: o.ink }}><Ico n={o.ic} size={22} /></span>
              <h3>{o.t}</h3>
              <p>{o.d}</p>
              <span className="hn-ol">See the solutions<Arrow size={14} /></span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

const css = `
  .hn-jsec{padding:72px 0 76px}
  .hn-jst{list-style:none;margin:40px 0 0;padding:0;display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:14px}
  .hn-jst li{position:relative;display:flex}
  .hn-jst li:not(:last-child)::after{content:"";position:absolute;right:-12px;top:50%;width:9px;height:9px;margin-top:-5px;border-top:2.5px solid ${C.BLUE};border-right:2.5px solid ${C.BLUE};transform:rotate(45deg);opacity:.55;z-index:1}
  .hn-jt{flex:1;width:100%;display:flex;flex-direction:column;align-items:flex-start;gap:8px;padding:16px 12px 14px;border-radius:18px;background:#fff;border:1px solid ${C.LINE};box-shadow:0 20px 34px -28px rgba(16,42,67,.5);text-align:left}
  .hn-jh{display:flex;align-items:center;gap:9px}
  .hn-jnum{display:inline-flex;align-items:center;justify-content:center;flex:none;width:24px;height:24px;border-radius:50%;background:${C.BLUE};color:#fff;font-size:12px;font-weight:800}
  .hn-jh b{font-family:var(--font-display),system-ui,sans-serif;font-size:17px;font-weight:700;color:${C.NAVY}}
  .hn-jt p{margin:0;font-size:13px;line-height:1.45;color:${C.SOFT}}
  .hn-jt .hn-chip{margin-top:auto;gap:6px;padding:4px 10px 4px 5px;border-radius:14px;font-size:11.5px;line-height:1.25;white-space:normal;text-align:left}

  .hv{width:100%;display:grid;gap:0;margin-top:4px;padding:6px 8px;border-radius:12px;background:${C.TINT};border:1px solid ${C.LINE};text-align:left}
  .hv-r{display:flex;align-items:center;gap:7px;padding:5px 0;min-width:0}
  .hv-r + .hv-r{border-top:1px solid ${C.LINE}}
  .hv-r span{display:grid;gap:0;min-width:0}
  .hv-r b{font-family:var(--font-sans),system-ui,sans-serif;font-size:11.5px;font-weight:700;color:${C.NAVY};line-height:1.25;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .hv-r small{display:block;font-size:10.5px;line-height:1.3;color:${C.SOFT};font-weight:500}
  .hv-r span small{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .hv-r u{margin-left:auto;text-decoration:none;padding:2px 8px;border-radius:999px;background:#E6F0FD;color:${C.BLUE};font-size:10px;font-weight:700;white-space:nowrap}
  .hv-r u.ok{background:#E3F6EC;color:#1B7A4B}
  .hv-amt{margin-left:0}
  .hv-av{position:relative;flex:none;display:block;overflow:hidden;border-radius:50%;background:${C.MIST};box-shadow:0 0 0 2px #fff}
  .hv-sl{display:grid;grid-template-columns:repeat(3,1fr);gap:4px;padding:4px 0 2px}
  .hv-sl i{font-style:normal;text-align:center;padding:4px 0;border-radius:7px;border:1px solid ${C.LINE};background:#fff;font-size:10.5px;font-weight:700;color:${C.NAVY}}
  .hv-sl i.on{background:${C.BLUE};border-color:${C.BLUE};color:#fff}
  .hv-bub{margin:3px 0 4px;padding:7px 9px;border-radius:12px 12px 12px 3px;background:#fff;border:1px solid ${C.LINE};font-size:11px;line-height:1.4;color:${C.INK}}

  @supports (animation-timeline: view()){
    @keyframes hnRise{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
    .hn-jst li{animation:hnRise ease-out both;animation-timeline:view();animation-range:entry 10% entry 55%}
    .hn-jst li:nth-child(2){animation-range:entry 14% entry 58%}
    .hn-jst li:nth-child(3){animation-range:entry 18% entry 61%}
    .hn-jst li:nth-child(4){animation-range:entry 22% entry 64%}
    .hn-jst li:nth-child(5){animation-range:entry 26% entry 67%}
    .hn-jst li:nth-child(6){animation-range:entry 30% entry 70%}
  }

  .hn-ob{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px;margin-top:44px}
  .hn-oc{display:flex;flex-direction:column;padding:26px 24px 22px;border-radius:22px;background:#fff;border:1px solid ${C.LINE};text-decoration:none;transition:transform .25s,box-shadow .25s,border-color .25s}
  .hn-oc:hover{transform:translateY(-4px);border-color:var(--oc);box-shadow:0 24px 50px -26px rgba(49,70,90,.35)}
  .hn-oc:focus-visible{outline:3px solid ${C.BLUE};outline-offset:3px}
  .hn-oi{display:flex;align-items:center;justify-content:center;width:48px;height:48px;border-radius:14px}
  .hn-oc h3{margin:20px 0 0;font-family:var(--font-display),system-ui,sans-serif;font-weight:700;color:${C.NAVY}}
  .hs-root .hn-oc h3{font-size:21px!important;line-height:1.3!important}
  .hn-oc p{margin:12px 0 0;flex:1;font-size:14.5px;line-height:1.65;color:${C.SOFT}}
  .hn-ol{display:inline-flex;align-items:center;gap:8px;margin-top:18px;padding-top:16px;border-top:1px solid ${C.LINE};font-size:14px;font-weight:700;color:var(--oc)}
  .hn-ol svg{transition:transform .2s}
  .hn-oc:hover .hn-ol svg{transform:translateX(4px)}
  @media (max-width:980px){.hn-ob{grid-template-columns:repeat(2,minmax(0,1fr))}}
  @media (max-width:900px){
    .hn-jsec{padding:56px 0}
    .hn-jst{grid-template-columns:1fr;gap:26px;margin-top:32px}
    .hn-jst li{animation:none}
    .hn-jst li:not(:last-child)::after{right:auto;left:30px;top:auto;bottom:-19px;margin:0;transform:rotate(135deg)}
    .hn-jt{padding:16px 16px 14px}
    .hv{max-width:340px}
  }
  @media (max-width:600px){.hn-ob{grid-template-columns:1fr}}
  @media (prefers-reduced-motion:reduce){.hn-jst li{animation:none!important;transform:none!important;opacity:1!important}.hn-oc,.hn-ol svg{transition:none}}
`;
