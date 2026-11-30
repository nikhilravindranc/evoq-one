import { C } from "./hcData";
import { HnShell } from "./HnShell";
import { SolutionChip, ProductChip, Arrow, Close, Demo, Head } from "./HnUi";
import { PRODUCTS, BASE, pageCss, stepsCss } from "./hnData";

/* Hospitals page (docs/healthcare-microsite-plan.md): EVOQ works beside the system a hospital already runs. Hero, standards, what changes, the
   app for each problem, the rollout, platform or individual apps, settings, closing. Nothing here is clinic content. */

const SEGMENTS = ["Hospitals", "Diagnostic centres", "Multi-location groups", "Other healthcare"];

const CHANGES = [
  { t: "Referrals are tracked", d: "Referrals and enquiries from departments and locations are recorded with the conversation and the next step.", apps: ["Patient Relationships"] },
  { t: "Schedules are coordinated", d: "Provider schedules and appointments are organized across departments and locations.", apps: ["Practice Operations"] },
  { t: "Locations share records", d: "Practices and locations run on the same patient and appointment records.", apps: [] as string[] },
];

const PROBLEMS: { p: string; apps: string[] }[] = [
  { p: "Referrals get lost between departments", apps: ["Patient Relationships"] },
  { p: "Schedules clash across departments", apps: ["Practice Operations"] },
  { p: "Patients cannot find an open slot", apps: ["Patient Access & Payments"] },
  { p: "Payments are chased by hand", apps: ["Patient Access & Payments"] },
  { p: "Patients miss follow up visits", apps: ["Patient Engagement"] },
];

const STEPS = [
  { t: "Pilot", d: "Start with one department and one app." },
  { t: "Extend", d: "Add more departments and more apps." },
  { t: "Connect", d: "Bring more locations onto the same records." },
];

const SETTINGS = [
  { k: "Hospitals", seg: "Hospitals", photo: "care-hospitals-2.jpg", pos: "50% 40%", d: "Referrals and provider schedules across departments." },
  { k: "Diagnostic centres", seg: "Diagnostic centres", photo: "care-diagnostics-2.jpg", pos: "50% 40%", d: "Referrals tracked until the test is booked and paid." },
  { k: "Multi-location groups", seg: "Multi-location groups", photo: "care-multilocation.jpg", pos: "50% 40%", d: "Locations run on the same patient and appointment records." },
];

export function HnHospitals() {
  return (
    <HnShell active="hospitals" segments={SEGMENTS} hero={<Hero />}>
      <style>{pageCss + stepsCss + css}</style>

      <section id="standards" className="hn-sec scroll-mt-24">
        <div className="hn-wrap">
          <Head eyebrow="Your existing system" title="Connects through health data standards." sub="HL7, FHIR and APIs for exchanging health information with the system you already run, with privacy and data protection requirements checked against your organization." max={900} />
          <div className="hn-std" role="group" aria-label="EVOQ Healthcare beside your existing hospital system">
            <div className="hn-sbox"><b>Your hospital system</b><span>The system you already run</span></div>
            <div className="hn-sbridge" aria-hidden="true">
              <span className="hn-line" />
              <span className="hn-tags"><i>HL7</i><i>FHIR</i><i>APIs</i></span>
              <span className="hn-line" />
            </div>
            <div className="hn-sbox on"><b>EVOQ Healthcare</b><span>Referrals, schedules and patient follow ups</span></div>
          </div>
        </div>
      </section>

      <section id="changes" className="hn-sec scroll-mt-24" style={{ paddingTop: 0 }}>
        <div className="hn-wrap">
          <Head eyebrow="For hospitals" title="What changes for a hospital." />
          <div className="hn-three">
            {CHANGES.map((c, i) => (
              <div key={c.t} className="hn-card">
                <span className="hn-num">{String(i + 1).padStart(2, "0")}</span>
                <h3>{c.t}</h3>
                <p>{c.d}</p>
                {c.apps.length ? <div className="hn-cc">{c.apps.map((a) => <SolutionChip key={a} name={a} size={20} />)}</div> : null}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="gap" className="hn-sec scroll-mt-24" style={{ paddingTop: 0 }}>
        <div className="hn-wrap">
          <Head eyebrow="Where to start" title="Which part of your hospital needs help first?" />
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

      <section id="ways" className="hn-sec scroll-mt-24" style={{ paddingTop: 0 }}>
        <div className="hn-wrap">
          <Head eyebrow="Your options" title="Get the platform, or start with one app." />
          <div className="hn-ways">
            <div className="hn-way">
              <h3>Individual apps</h3>
              <p>Take one app or several. Suits hospitals that want to pilot a department first.</p>
              <div className="hn-cc">{PRODUCTS.map((a) => <ProductChip key={a.name} name={a.name} size={20} />)}</div>
            </div>
            <div className="hn-way">
              <h3>EVOQ Healthcare platform</h3>
              <p>All the apps together. Suits hospitals that want every department on the same apps.</p>
            </div>
          </div>
          <div className="hn-wfoot">
            <p>Pricing depends on what you need. Request a demo and we will go through it with you.</p>
            <Demo where="ways, hospitals" />
          </div>
        </div>
      </section>

      <section id="settings" className="hn-sec scroll-mt-24" style={{ paddingTop: 0 }}>
        <div className="hn-wrap">
          <Head eyebrow="Who it's for" title="Your setting." />
          <div className="hn-three hn-set">
            {SETTINGS.map((s) => (
              <div key={s.k} className="hn-sc">
                <span className="hn-sph" style={{ backgroundImage: `url(/healthcare/stock/${s.photo})`, backgroundPosition: s.pos }} role="img" aria-label={`${s.k} photograph`} />
                <div className="hn-sb">
                  <h3>{s.k}</h3>
                  <p>{s.d}</p>
                  <Demo where={`setting, ${s.k}`} segment={s.seg} variant="ghost" className="hn-sbtn" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Close
        title="Tell us how your hospital is organized, and we will show where EVOQ fits."
        note="Pricing depends on what you need."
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
            <p className="hn-eyebrow">EVOQ for hospitals</p>
            <h1 className="hn-h1">Works beside the hospital system you already run.</h1>
            <p className="hn-hp">For hospitals, diagnostic centres and multi-location groups. EVOQ works alongside the system you already use.</p>
            <div className="hn-hb">
              <Demo where="hero, hospitals" />
              <a href="#standards" className="hn-btn ghost">See how it connects</a>
            </div>
          </div>
          <span className="hn-hph" style={{ backgroundImage: "url(/healthcare/stock/care-hospitals-2.jpg)" }} role="img" aria-label="A hospital team photograph" />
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

  .hn-roll{padding:56px;border-radius:36px;background:${C.TINT};border:1px solid ${C.LINE}}
  .hn-rnote{margin:28px 0 0;font-size:15.5px;font-weight:700;color:${C.NAVY}}

  .hn-set .hn-sc,.hn-set .hn-sc:nth-child(n+4){grid-column:auto}

  @media (max-width:1000px){
    .hn-std{grid-template-columns:1fr;gap:18px;padding:28px 24px}
    .hn-sbridge{flex-direction:column;gap:8px}
    .hn-line{width:2px;height:22px;flex:none}
    .hn-roll{padding:36px 28px}
  }
  @media (max-width:760px){.hn-roll{padding:28px 20px;border-radius:26px}.hn-std{border-radius:24px}}
`;
