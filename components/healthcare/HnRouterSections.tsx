import type { ReactNode } from "react";
import { C } from "./hcData";
import { Ico, type IconName } from "./HnIcons";
import { AppChip, Head } from "./HnUi";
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

const OUTCOMES: { who: string; ic: IconName; items: [string, string][] }[] = [
  {
    who: "For your team", ic: "users",
    items: [
      ["Every enquiry has an owner and a due date.", "Each enquiry and referral is recorded with the conversation and the next step."],
      ["The day's schedule is in one place.", "The front desk and the providers see the same appointments and visit details."],
      ["Payments match the visit, and overdue invoices are followed up.", "Invoices are raised for visits and payments recorded against them."],
    ],
  },
  {
    who: "For your patients", ic: "message",
    items: [
      ["They book an open slot online, without a call.", "Open slots are based on provider availability."],
      ["They are reminded before the visit.", "Email and SMS reminders go out ahead of the appointment."],
      ["They hear from you when a check up is due.", "Email and SMS campaigns reach them, and the results are tracked."],
    ],
  },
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
                <AppChip name={s.app} size={20} />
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
        <Head eyebrow="Outcomes" title="What your team and patients get." />
        <div className="hn-out">
          {OUTCOMES.map((g) => (
            <div key={g.who} className="hn-og">
              <div className="hn-oh"><span><Ico n={g.ic} size={20} /></span><h3>{g.who}</h3></div>
              <ul>
                {g.items.map(([t, d]) => (
                  <li key={t}>
                    <span className="hn-ot"><Ico n="tick" size={14} sw={3} /></span>
                    <div><b>{t}</b><p>{d}</p></div>
                  </li>
                ))}
              </ul>
            </div>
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

  .hn-out{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:24px;margin-top:44px}
  .hn-og{padding:32px 32px 12px;border-radius:28px;background:#fff;border:1px solid ${C.LINE};box-shadow:0 26px 46px -38px rgba(16,42,67,.5)}
  .hn-oh{display:flex;align-items:center;gap:12px;padding-bottom:20px;border-bottom:1px solid ${C.LINE}}
  .hn-oh span{display:flex;align-items:center;justify-content:center;width:40px;height:40px;border-radius:12px;background:#E6F0FD;color:${C.BLUE}}
  .hn-og .hn-oh h3{margin:0;font-family:var(--font-display),system-ui,sans-serif;font-size:14px!important;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:${C.CYAN}}
  .hn-og ul{list-style:none;margin:0;padding:0}
  .hn-og li{display:flex;gap:16px;align-items:flex-start;padding:22px 0;border-top:1px solid ${C.LINE}}
  .hn-og li:first-child{border-top:0}
  .hn-ot{flex:none;display:flex;align-items:center;justify-content:center;width:24px;height:24px;margin-top:2px;border-radius:50%;background:${C.BLUE};color:#fff}
  .hn-og b{display:block;font-family:var(--font-display),system-ui,sans-serif;font-size:20px;line-height:1.35;font-weight:700;letter-spacing:-.01em;color:${C.NAVY};text-wrap:balance}
  .hn-og p{margin:6px 0 0;font-size:15.5px;line-height:1.65;color:${C.SOFT}}

  @media (max-width:900px){.hn-out{grid-template-columns:1fr}}
  @media (max-width:900px){
    .hn-jsec{padding:56px 0}
    .hn-jst{grid-template-columns:1fr;gap:26px;margin-top:32px}
    .hn-jst li{animation:none}
    .hn-jst li:not(:last-child)::after{right:auto;left:30px;top:auto;bottom:-19px;margin:0;transform:rotate(135deg)}
    .hn-jt{padding:16px 16px 14px}
    .hv{max-width:340px}
  }
  @media (max-width:600px){.hn-og{padding:24px 20px 6px;border-radius:22px}.hn-og b{font-size:18px}}
  @media (prefers-reduced-motion:reduce){.hn-jst li{animation:none!important;transform:none!important;opacity:1!important}}
`;
