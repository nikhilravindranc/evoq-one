import Image from "next/image";
import type { ReactNode } from "react";
import { Head } from "./HnUi";
import { T } from "./hnTheme";

/* The patient journey (docs/healthcare-landing-plan.md, section 4): six step cards in a single row, each with its number and name, a line of copy and
   a small app card, joined by a chevron in the gap. The cards follow the earlier journey design. Tablet shows three across, phones one. The names
   and figures on the small cards are sample data. */

const Face = ({ n, s = 28 }: { n: string; s?: number }) => <Image src={`/healthcare/avatars/${n}.jpg`} alt="" width={s} height={s} className="hj-face" style={{ width: s, height: s }} />;

const Person = ({ face, name, sub, s = 28 }: { face: string; name: string; sub: string; s?: number }) => (
  <div className="hj-p"><Face n={face} s={s} /><span><b>{name}</b><small>{sub}</small></span></div>
);

const STEPS: { n: string; d: string; card: () => ReactNode }[] = [
  {
    n: "Enquiry", d: "Staff record the enquiry with its source and next step.",
    card: () => (
      <>
        <Person face="priya" name="Priya Menon" sub="Consultation call" s={28} />
        <div className="hj-ln" />
        <div className="hj-f"><span className="hj-s"><Face n="daniel" s={20} />Due today</span><i className="hj-pill">Website</i></div>
      </>
    ),
  },
  {
    n: "Booking", d: "Patients pick an open slot online.",
    card: () => (
      <>
        <Person face="emma-b" name="Dr. Shah" sub="30 minute visit" />
        <div className="hj-slots"><i>10:00</i><i className="on">10:30</i><i>11:00</i></div>
      </>
    ),
  },
  {
    n: "Visit", d: "Providers open the schedule and the patient record.",
    card: () => (
      <>
        <Person face="sophia" name="09:00 Anika Rao" sub="Dr. Shah" />
        <div className="hj-ln" />
        <div className="hj-f"><span className="hj-s grey">Recorded</span><i className="hj-pill g">Checked in</i></div>
      </>
    ),
  },
  {
    n: "Payment", d: "Your team raises the invoice and records the payment.",
    card: () => (
      <>
        <Person face="rohan" name="Vikram Nair" sub="INV 1043" />
        <div className="hj-ln" />
        <div className="hj-f"><b className="hj-amt">1,200.00</b><i className="hj-pill g">Paid</i></div>
      </>
    ),
  },
  {
    n: "Reminder", d: "Email and SMS reach patients due back.",
    card: () => (
      <>
        <div className="hj-p"><Face n="sophia" s={26} /><span><b>SMS to Anika Rao</b></span></div>
        <p className="hj-bub">Hi Anika, it is time for your next check up.</p>
      </>
    ),
  },
  {
    n: "Follow up", d: "A named owner closes follow ups by their due date.",
    card: () => (
      <>
        <Person face="priya" name="Priya Menon" sub="Referral follow up" />
        <div className="hj-ln" />
        <div className="hj-f"><span className="hj-s"><Face n="noah" s={20} />Due Thursday</span><i className="hj-pill">Open</i></div>
      </>
    ),
  },
];

export function HnJourney() {
  return (
    <section id="journey" className="hn-sec hj-sec scroll-mt-24">
      <style>{css}</style>
      <div className="hj-wrap">
        <Head eyebrow="Journey" title="How a patient moves through your practice." />
        <ol className="hj-row">
          {STEPS.map((s, i) => (
            <li key={s.n}>
              <div className="hj-card">
                <div className="hj-top"><span className="hj-node" aria-hidden="true">{i + 1}</span><h3>{s.n}</h3></div>
                <p>{s.d}</p>
                <div className="hj-mini">{s.card()}</div>
              </div>
              {i < STEPS.length - 1 ? (
                <svg className="hj-chev" width="9" height="14" viewBox="0 0 9 14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M1.5 1.5L7 7l-5.5 5.5" /></svg>
              ) : null}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

const css = `
  .hj-sec{background:#fff;padding:72px 0 80px}
  .hj-wrap{max-width:1300px;margin:0 auto;padding:0 24px}
  .hj-row{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:0 24px;list-style:none;margin:40px 0 0;padding:0}
  .hj-row>li{position:relative;display:flex}
  .hj-chev{position:absolute;right:-16px;top:50%;margin-top:-7px;color:#8FB0DE}
  .hj-card{flex:1;min-width:0;display:flex;flex-direction:column;padding:12px 12px 14px;border-radius:20px;background:#fff;border:1px solid #E4EAF0;box-shadow:0 26px 30px -22px rgba(16,42,67,.28)}
  .hj-top{display:flex;align-items:center;gap:10px;padding-top:6px}
  .hj-node{display:grid;place-items:center;flex:none;width:24px;height:24px;border-radius:50%;background:${T.blue};color:#fff;font-size:12px;font-weight:800}
  .hj-row h3{margin:0;font-family:var(--font-display),system-ui,sans-serif;font-weight:700;color:#31465A}
  .hs-root .hj-row h3{font-size:17px!important;line-height:1.3!important}
  .hj-card>p{margin:12px 0 14px;padding:0 2px;font-size:14px;line-height:1.55;color:#64748B}
  .hj-mini{margin-top:auto;display:grid;gap:9px;padding:9px 10px 10px;border-radius:12px;background:#F4F8FB;border:1px solid #E3EAF1;text-align:left}
  .hj-p{display:flex;align-items:center;gap:8px;min-width:0}
  .hj-p>span{display:grid;min-width:0;flex:1}
  .hj-p b{font-size:12px;line-height:1.3;color:#31465A;white-space:nowrap}
  .hj-p small{font-size:11px;line-height:1.35;color:#64748B;white-space:nowrap}
  .hj-face{border-radius:50%;object-fit:cover;flex:none}
  .hj-ln{height:1px;background:#DCE4EC}
  .hj-f{display:flex;align-items:center;justify-content:space-between;gap:8px}
  .hj-s{display:inline-flex;align-items:center;gap:6px;font-size:11px;color:#64748B;white-space:nowrap}.hj-s.grey{color:#64748B}
  .hj-amt{font-size:12.5px;color:#31465A}
  .hj-pill{font-style:normal;padding:3px 8px;border-radius:999px;background:#DDEAFB;color:#1F62B3;font-size:11px;font-weight:700;white-space:nowrap}
  .hj-pill.g{background:#DDF3E6;color:#1E7B47}
  .hj-slots{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}
  .hj-slots i{font-style:normal;text-align:center;padding:6px 0;border-radius:8px;background:#fff;border:1px solid #D9E1E9;font-size:11.5px;font-weight:600;color:#31465A}
  .hj-slots i.on{background:${T.blue};border-color:${T.blue};color:#fff}
  .hj-bub{margin:0!important;padding:9px 11px;border-radius:12px;background:#fff;border:1px solid #E3EAF1;font-size:12px!important;line-height:1.45;color:#31465A!important}
  @media (max-width:1100px){
    .hj-row{grid-template-columns:repeat(3,minmax(0,1fr));gap:40px 36px}
    .hj-chev{right:-22px}
    .hj-row>li:nth-child(3n) .hj-chev{display:none}
  }
  @media (max-width:700px){
    .hj-sec{padding:56px 0}
    .hj-wrap{padding:0 20px}
    .hj-row{grid-template-columns:1fr;gap:36px;margin-top:30px}
    .hj-row>li:nth-child(3n) .hj-chev{display:block}
    .hj-chev{right:auto;left:50%;top:auto;bottom:-25px;margin:0 0 0 -4px;transform:rotate(90deg)}
    .hj-card{padding:14px 16px 16px}
  }
`;
