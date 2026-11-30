import { C } from "./hcData";
import { Mark } from "./HcUi";
import { HnShell } from "./HnShell";
import { SolutionChip, Arrow, Close, Demo, Head } from "./HnUi";
import { SOLUTIONS, BASE, pageCss } from "./hnData";

/* Clinics page (docs/healthcare-microsite-plan.md): hero, what changes, the full platform as the primary offer, the app for each problem,
   the specialities, closing. Nothing here is hospital content. */

const SEGMENTS = ["General clinics", "Dental", "Aesthetics", "Wellness", "Multi-specialty clinics", "Other healthcare"];

const CHANGES = [
  { t: "Enquiries get an owner", d: "Enquiries and referrals are recorded with the conversation and the next step, so each follow up has a named owner.", apps: ["Patient Relationships"] },
  { t: "Appointments are organized", d: "Provider schedules are kept in one place, and patients pick an open slot online.", apps: ["Practice Operations", "Patient Access & Payments"] },
  { t: "Patients stay in touch", d: "Email and SMS reminders and campaigns reach the patients who are due back.", apps: ["Patient Engagement"] },
];

const PROBLEMS: { p: string; apps: string[] }[] = [
  { p: "Appointments take too much of the day", apps: ["Practice Operations", "Patient Access & Payments"] },
  { p: "Enquiries get lost", apps: ["Patient Relationships"] },
  { p: "Payments are chased by hand", apps: ["Patient Access & Payments"] },
  { p: "Patients do not come back", apps: ["Patient Engagement"] },
];

const SPECIALITIES = [
  { k: "General clinics", seg: "General clinics", photo: "care-clinics-2.jpg", pos: "50% 40%", d: "Provider schedules, appointments and visit details kept with the patient's record." },
  { k: "Dental", seg: "Dental", photo: "care-dental-2.jpg", pos: "50% 40%", d: "Appointments by provider, with recalls and follow ups given a due date." },
  { k: "Aesthetics", seg: "Aesthetics", photo: "care-aesthetics.jpg", pos: "50% 35%", d: "An enquiry tracked through consultation and treatment on the patient's record." },
  { k: "Wellness", seg: "Wellness", photo: "pm-tile-wellness.jpg", pos: "50% 40%", d: "Bookings, reminders and follow ups that bring patients back." },
  { k: "Multi-specialty clinics", seg: "Multi-specialty clinics", photo: "org-team.jpg", pos: "50% 30%", d: "Provider schedules and appointments across specialities, with referrals between them tracked.", more: true },
];

export function HnClinics() {
  return (
    <HnShell active="clinics" segments={SEGMENTS} segmentLabel="Type of clinic" hero={<Hero />}>
      <style>{pageCss}</style>

      <section id="changes" className="hn-sec scroll-mt-24">
        <div className="hn-wrap">
          <Head eyebrow="For clinics" title="What changes in your clinic." />
          <div className="hn-three">
            {CHANGES.map((c, i) => (
              <div key={c.t} className="hn-card">
                <span className="hn-num">{String(i + 1).padStart(2, "0")}</span>
                <h3>{c.t}</h3>
                <p>{c.d}</p>
                <div className="hn-cc">{c.apps.map((a) => <SolutionChip key={a} name={a} size={20} />)}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="platform" className="hn-sec scroll-mt-24" style={{ paddingTop: 0 }}>
        <div className="hn-wrap">
          <div className="hn-plat">
            <div className="hn-pl">
              <p className="hn-eyebrow">Everything together</p>
              <h2 className="hn-h2">EVOQ Healthcare, the full platform.</h2>
              <p className="hn-sub">Patient Relationships, Practice Operations, Patient Engagement and Patient Access &amp; Payments together. Suits new clinics and clinics changing how they work.</p>
              <p className="hn-pn">Pricing depends on what you need. Request a demo and we will go through it with you.</p>
              <div style={{ marginTop: 28 }}><Demo where="platform, clinics" /></div>
            </div>
            <div className="hn-pr">
              {SOLUTIONS.map((a) => (
                <a key={a.name} href={a.href} className="hn-app">
                  <Mark name={a.mark} size={38} />
                  <span><b>{a.name}</b><small>{a.line}</small></span>
                  <Arrow />
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="gap" className="hn-sec scroll-mt-24" style={{ paddingTop: 0 }}>
        <div className="hn-wrap">
          <Head eyebrow="Already have some tools?" title="Start with the solution for your gap." sub="Take one app or several." />
          <div className="hn-rows">
            {PROBLEMS.map((r, i) => (
              <div key={r.p} className="hn-row">
                <span className="hn-rn">{String(i + 1).padStart(2, "0")}</span>
                <b>{r.p}</b>
                <div className="hn-rc">{r.apps.map((a) => <SolutionChip key={a} name={a} size={22} />)}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="specialities" className="hn-sec scroll-mt-24" style={{ paddingTop: 0 }}>
        <div className="hn-wrap">
          <Head eyebrow="Who it's for" title="Your speciality." />
          <div className="hn-spec">
            {SPECIALITIES.map((s) => (
              <div key={s.k} className="hn-sc">
                <span className="hn-sph" style={{ backgroundImage: `url(/healthcare/stock/${s.photo})`, backgroundPosition: s.pos }} role="img" aria-label={`${s.k} photograph`} />
                <div className="hn-sb">
                  <h3>{s.k}</h3>
                  <p>{s.d}</p>
                  {s.more ? <a href={`${BASE}/hospitals`} className="hn-more">Already have a system? See how EVOQ works beside it</a> : null}
                  <Demo where={`speciality, ${s.k}`} segment={s.seg} variant="ghost" className="hn-sbtn" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Close
        title="Show us how your clinic runs today."
        body="Request a demo and we will show where EVOQ Healthcare fits."
        where="closing, clinics"
        extra={<a href={`${BASE}/hospitals`} className="hn-clink">Run a hospital? See EVOQ for hospitals</a>}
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
            <p className="hn-eyebrow">EVOQ for clinics</p>
            <h1 className="hn-h1">Everything for your front desk, in one platform.</h1>
            <p className="hn-hp">For general clinics, dental, aesthetics, wellness and multi-specialty clinics. Keep appointments, enquiries and invoices with the patient's record.</p>
            <div className="hn-hb">
              <Demo where="hero, clinics" />
              <a href="#changes" className="hn-btn ghost">See what changes</a>
            </div>
          </div>
          <span className="hn-hph" style={{ backgroundImage: "url(/healthcare/stock/care-clinics-2.jpg)" }} role="img" aria-label="A clinic team photograph" />
        </div>
      </div>
    </section>
  );
}
