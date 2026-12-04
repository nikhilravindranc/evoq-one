import { C } from "./hcData";
import { HnShell } from "./HnShell";
import { Close, Demo, Head } from "./HnUi";
import { Ico } from "./HnIcons";
import { SOLUTION_ICON, type SolutionName } from "./hnClinicsKit";
import { BASE, pageCss, stepsCss } from "./hnData";
import type { IconName } from "./HnIcons";

/* Hospitals page, version 1, at /solutions/healthcare/hospitals-v1 (docs/healthcare-hospitals-final-plan.md). Kept for review beside the current page. A simple page: who it is for, where to start, the hospital system stays the record,
   rollout, questions and the closing. Solution names only, no product names. Nothing here is clinic content, and no security section for now. */

/* This version keeps its own list of settings (the shared menu list in hnNav.ts still has the older names). */
const HOSPITAL_SETTINGS: { k: string; d: string; icon: IconName }[] = [
  { k: "Hospitals and networks", d: "Referrals and schedules across departments.", icon: "users" },
  { k: "Diagnostic centres", d: "Referrals followed until the test is booked and paid.", icon: "mirror" },
  { k: "Multi location groups", d: "The schedule filtered by location, with rooms and roles set for your sites.", icon: "chart" },
];

const SEGMENTS = [...HOSPITAL_SETTINGS.map((s) => s.k), "Other healthcare"];

const SETTINGS: Record<string, { line: string; photo: string; pos: string; points: string[]; note?: string }> = {
  "Hospitals and networks": {
    line: "Referrals and schedules across departments, beside your hospital system.",
    photo: "hc-cta-team.jpg", pos: "50% 30%",
    points: [
      "Referrals from doctors and departments recorded with a source, a next step and an owner",
      "Provider schedules side by side, with a list of overdue follow ups, cancellations and gaps",
      "Reminders and follow up messages by email, SMS and WhatsApp, through your own provider",
      "A booking page for your services, and invoices with payments recorded",
    ],
    note: "Includes multi specialty hospitals, specialty hospitals, nursing homes and day care centres.",
  },
  "Diagnostic centres": {
    line: "Referrals followed until the test is booked and paid, beside your lab or imaging system.",
    photo: "care-diagnostics-2.jpg", pos: "50% 40%",
    points: [
      "Referrals from doctors and partners recorded with their source and next step",
      "Tests booked on a booking page, with reminders by email, SMS and WhatsApp",
      "Invoices with payments recorded, and follow ups for repeat tests",
      "Orders, samples and reports stay in your lab or imaging system",
    ],
  },
  "Multi location groups": {
    line: "The schedule filtered by location, with rooms and roles set for your sites.",
    photo: "care-multilocation.jpg", pos: "50% 38%",
    points: [
      "Locations with their own hours and rooms",
      "The schedule filtered by provider, service, location and room",
      "Roles and permissions that set who sees what",
      "Your own system stays in place at your locations",
    ],
  },
};

const ROWS: { p: string; solution: SolutionName; line: string }[] = [
  { p: "Referrals get lost between departments", solution: "Patient Relationships", line: "Referrals recorded with a source, a next step and an owner." },
  { p: "Schedules clash across departments", solution: "Practice Operations", line: "Provider schedules side by side, with gaps and overdue follow ups listed." },
  { p: "Patients cannot find an open slot", solution: "Patient Access & Payments", line: "A booking page for your services, providers and rules." },
  { p: "Payments are chased by hand", solution: "Patient Access & Payments", line: "Invoices with payments recorded." },
  { p: "Patients miss follow up visits", solution: "Patient Engagement", line: "Reminders, and a recall list of patients due back for your team to review." },
  { p: "Enquiry sources are unclear", solution: "Growth and Insights", line: "Enquiries to appointments, by source and by service." },
];

const POINTS = [
  "What moves between the two, and in which direction, is agreed for your project.",
  "We connect to your call centre, referral partners and insurer systems as part of the project.",
  "Reminders and campaigns go out by email, SMS and WhatsApp, through your own provider.",
];

const STEPS = [
  { t: "Pilot", d: "Start with a department and a solution." },
  { t: "Extend", d: "Add more departments and solutions." },
  { t: "Connect", d: "Bring more locations onto EVOQ." },
];

const FAQ: [string, string][] = [
  ["Does EVOQ replace our hospital system?", "No. Your hospital system stays the record, and EVOQ works beside it."],
  ["How does EVOQ connect to our system?", "Connecting is a project we scope with you, using the standards your system supports, such as APIs, HL7 and FHIR."],
  ["Can we start with a department?", "Yes. Start with a pilot in a department, then add more departments and locations."],
  ["Can you connect to our call centre and insurer systems?", "Yes, as part of the project. We connect to your call centre, referral partners and insurer systems."],
  ["How are several locations handled?", "The schedule can be filtered by location, and locations have their own hours and rooms."],
];

export function HnHospitalsV1() {
  return (
    <HnShell segments={SEGMENTS} hero={<Hero />}>
      <style>{pageCss + stepsCss + css}</style>

      <section id="settings" className="hn-sec scroll-mt-24">
        <div className="hn-wrap">
          <Head eyebrow="Who it is for" title="Hospitals, diagnostic centres and groups with several locations." />
          <div className="hn-three hn-set">
            {HOSPITAL_SETTINGS.map((s) => {
              const m = SETTINGS[s.k];
              return (
                <div key={s.k} className="hn-sc">
                  <span className="hn-sph" style={{ backgroundImage: `url(/healthcare/stock/${m.photo})`, backgroundPosition: m.pos }} role="img" aria-label={`${s.k} photograph`} />
                  <div className="hn-sb">
                    <h3>{s.k}</h3>
                    <p>{m.line}</p>
                    <ul className="hn-pts">{m.points.map((t) => <li key={t}>{t}</li>)}</ul>
                    {m.note ? <p className="hn-cov">{m.note}</p> : null}
                    <Demo where={`setting, ${s.k}`} segment={s.k} variant="ghost" className="hn-sbtn" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="start" className="hn-sec scroll-mt-24" style={{ paddingTop: 0 }}>
        <div className="hn-wrap">
          <Head eyebrow="Where to start" title="Pick the problem to start with." sub="Start with a pilot in a department, then add more." />
          <div className="hn-rows">
            {ROWS.map((r, i) => (
              <div key={r.p} className="hn-row">
                <span className="hn-rn">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <b>{r.p}</b>
                  <small>{r.line}</small>
                </div>
                <div className="hn-rc">
                  <span className="hn-stag"><Ico n={SOLUTION_ICON[r.solution]} size={18} />{r.solution}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="system" className="hn-sec scroll-mt-24" style={{ paddingTop: 0 }}>
        <div className="hn-wrap">
          <Head eyebrow="Your hospital system" title="Your hospital system stays the record." sub="Connecting is a project we scope with you, using the standards your system supports." />
          <div className="hn-std" role="group" aria-label="EVOQ Healthcare beside your hospital system">
            <div className="hn-sbox"><b>Your hospital system</b><span>Admissions, discharge and billing</span></div>
            <div className="hn-sbridge" aria-hidden="true">
              <span className="hn-line" />
              <span className="hn-tags"><i>APIs</i><i>HL7</i><i>FHIR</i></span>
              <span className="hn-line" />
            </div>
            <div className="hn-sbox on"><b>EVOQ Healthcare</b><span>Referrals, schedules and follow ups</span></div>
          </div>
          <ul className="hn-sl">{POINTS.map((t) => <li key={t}>{t}</li>)}</ul>
        </div>
      </section>

      <section id="rollout" className="hn-sec scroll-mt-24" style={{ paddingTop: 0 }}>
        <div className="hn-wrap">
          <div className="hn-roll">
            <Head eyebrow="Rollout" title="Pilot, extend, connect." />
            <ol className="hn-steps">
              {STEPS.map((s, i) => (
                <li key={s.t}>
                  <span className="hn-sn">{i + 1}</span>
                  <b>{s.t}</b>
                  <p>{s.d}</p>
                </li>
              ))}
            </ol>
            <p className="hn-rnote">We plan the rollout with you during the demo.</p>
          </div>
        </div>
      </section>

      <section id="questions" className="hn-sec scroll-mt-24" style={{ paddingTop: 0 }}>
        <div className="hn-wrap">
          <Head eyebrow="Questions" title="Questions from hospital teams." />
          <div className="hn-faq">
            {FAQ.map(([q, a]) => (
              <details key={q}>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <Close
        title="Show us how your hospital runs today."
        body="Tell us your departments, your locations and the system you run, and we will walk through EVOQ Healthcare with that in mind."
        where="closing, hospitals"
        extra={<a href={`${BASE}/clinics`} className="hn-clink">Run a clinic? See EVOQ for clinics</a>}
      />
    </HnShell>
  );
}

function Hero() {
  return (
    <section id="overview" className="hn-hero">
      <div className="hn-wrap">
        <div className="hn-hg">
          <div>
            <p className="hn-eyebrow">For hospitals</p>
            <h1 className="hn-h1">Referrals tracked, schedules coordinated, patients followed up.</h1>
            <p className="hn-hp">EVOQ works beside the system your hospital runs, and that system stays the record. Your teams handle enquiries, bookings and reminders in EVOQ.</p>
            <div className="hn-hb">
              <Demo where="hero, hospitals" />
              <a href="#system" className="hn-btn ghost">See how it connects</a>
            </div>
          </div>
          <span className="hn-hph" style={{ backgroundImage: "url(/healthcare/stock/care-hospitals-2.jpg)" }} role="img" aria-label="A patient with a doctor and a nurse in a hospital room" />
        </div>
      </div>
    </section>
  );
}

const css = `
  .hn-std{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,.8fr) minmax(0,1fr);gap:0;align-items:center;margin-top:44px;padding:36px;border-radius:32px;background:linear-gradient(135deg,#F1F7FD,#D6E7F9);box-shadow:inset 0 0 0 1px rgba(16,42,67,.06)}
  .hn-sbox{display:grid;gap:6px;padding:26px 24px;border-radius:22px;background:#fff;border:1px solid rgba(16,42,67,.1)}
  .hn-sbox b{font-family:var(--font-display),system-ui,sans-serif;font-size:19px;font-weight:700;color:${C.NAVY}}
  .hn-sbox span{font-size:14.5px;line-height:1.55;color:${C.SOFT}}
  .hn-sbox.on{background:${C.BLUE};border-color:${C.BLUE}}
  .hn-sbox.on b{color:#fff}.hn-sbox.on span{color:rgba(255,255,255,.82)}
  .hn-sbridge{display:flex;align-items:center;gap:0}
  .hn-line{flex:1;height:2px;background:${C.BLUE};opacity:.45}
  .hn-tags{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;padding:0 10px}
  .hn-tags i{font-style:normal;padding:5px 12px;border-radius:999px;background:#fff;border:1px solid ${C.LINE};font-size:13px;font-weight:700;color:${C.BLUE}}
  .hn-sl{list-style:none;margin:28px 0 0;padding:0;display:grid;gap:12px;max-width:760px}
  .hn-sl li{position:relative;padding-left:20px;font-size:16px;line-height:1.65;color:${C.SOFT}}
  .hn-sl li::before{content:"";position:absolute;left:0;top:.62em;width:8px;height:8px;border-radius:50%;background:${C.BLUE}}

  .hn-roll{padding:56px;border-radius:36px;background:${C.TINT};border:1px solid ${C.LINE}}
  .hn-rnote{margin:28px 0 0;font-size:15.5px;font-weight:700;color:${C.NAVY}}

  .hn-set .hn-sc,.hn-set .hn-sc:nth-child(n+4){grid-column:auto}
  .hn-set .hn-sph,.hn-set .hn-sc:nth-child(n+4) .hn-sph{height:auto;aspect-ratio:3 / 2}
  .hn-pts{list-style:none;margin:16px 0 0;padding:0;display:grid;gap:10px}
  .hn-pts li{position:relative;padding-left:18px;font-size:15px;line-height:1.55;color:${C.SOFT}}
  .hn-pts li::before{content:"";position:absolute;left:0;top:.55em;width:7px;height:7px;border-radius:50%;background:${C.BLUE}}
  .hn-cov{margin:14px 0 0;font-size:14px;line-height:1.55;font-weight:600;color:${C.NAVY}}
  .hn-set .hn-sb{padding-bottom:26px}
  .hn-set .hn-pts,.hn-set .hn-cov{margin-bottom:22px}
  .hn-set .hn-sb .hn-sbtn{margin-top:auto}

  .hn-row small{display:block;margin-top:6px;font-size:15px;line-height:1.55;font-weight:400;color:${C.SOFT}}
  .hn-stag{display:inline-flex;align-items:center;gap:8px;padding:6px 14px 6px 10px;border-radius:999px;background:#fff;border:1px solid ${C.LINE};font-size:13.5px;font-weight:700;color:${C.NAVY};white-space:nowrap}
  .hn-stag svg{color:${C.BLUE};flex:none}

  .hn-faq{margin-top:36px;border-bottom:1px solid ${C.LINE}}
  .hn-faq details{border-top:1px solid ${C.LINE};padding:20px 4px}
  .hn-faq summary{display:flex;align-items:center;justify-content:space-between;gap:16px;cursor:pointer;list-style:none;font-family:var(--font-display),system-ui,sans-serif;font-size:19px;font-weight:700;line-height:1.35;color:${C.NAVY}}
  .hn-faq summary::-webkit-details-marker{display:none}
  .hn-faq summary::after{content:"+";flex:none;font-size:26px;line-height:1;font-weight:500;color:${C.BLUE};transition:transform .2s}
  .hn-faq details[open] summary::after{transform:rotate(45deg)}
  .hn-faq summary:focus-visible{outline:3px solid ${C.BLUE};outline-offset:4px;border-radius:6px}
  .hn-faq p{margin:12px 0 0;max-width:68ch;font-size:16px;line-height:1.7;color:${C.SOFT}}

  @media (max-width:1000px){
    .hn-std{grid-template-columns:1fr;gap:18px;padding:28px 24px}
    .hn-sbridge{flex-direction:column;gap:8px}
    .hn-line{width:2px;height:22px;flex:none}
    .hn-roll{padding:36px 28px}
    .hn-set .hn-sc:nth-child(3){grid-column:1 / -1}
    .hn-set .hn-sc:nth-child(3) .hn-sph{aspect-ratio:3 / 1}
  }
  @media (max-width:760px){
    .hn-roll{padding:28px 20px;border-radius:26px}.hn-std{border-radius:24px}
    .hn-set .hn-sc:nth-child(3){grid-column:auto}
    .hn-set .hn-sc:nth-child(3) .hn-sph{aspect-ratio:3 / 2}
    .hn-faq summary{font-size:17px}
  }
  @media (prefers-reduced-motion:reduce){.hn-faq summary::after{transition:none}}
`;
