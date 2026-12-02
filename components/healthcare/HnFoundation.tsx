import Image from "next/image";
import type { ReactNode } from "react";
import { C } from "./hcData";
import { HERO_MOSAIC, SOLUTION_BACKDROPS, SOLUTIONS_PAGE } from "./hnImages";
import { HnFeatureOptions } from "./HnFeatureOptions";

/* Phase 2 review samples, round two (docs/healthcare-landing-plan.md, sections 6 and 7). Five samples: 1 hero mosaic of shapes and distinct
   photographs, 2 feature panel without a button (drawn screen), 2b the same panel with a real app screenshot, 3 three gradient cards,
   4 scrolling feature cards. Not linked from anywhere, noindex. */

const AV = (n: string) => `/healthcare/avatars/${n}.jpg`;
const ST = (n: string) => `/healthcare/stock/${n}`;
const HN = (n: string) => `/healthcare/hn/${n}.webp`;

function Ico({ n, s = 22 }: { n: "send" | "cal" | "heart" | "plus" | "star" | "chat" | "check" | "user"; s?: number }) {
  const p: Record<string, ReactNode> = {
    send: <path d="M21 3L10 14M21 3l-7 18-4-7-7-4 18-7z" />,
    cal: <><rect x="3" y="5" width="18" height="16" rx="3" /><path d="M8 3v4M16 3v4M3 10h18" /></>,
    heart: <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" />,
    plus: <path d="M12 5v14M5 12h14" />,
    star: <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9L12 3z" />,
    chat: <path d="M4 5h16v11H9l-5 4V5z" />,
    check: <path d="M5 12.5l4.5 4.5L19 7.5" />,
    user: <><circle cx="12" cy="8" r="4" /><path d="M4 20c1-4 4-6 8-6s7 2 8 6" /></>,
  };
  return <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{p[n]}</svg>;
}

function Face({ n, s = 32 }: { n: string; s?: number }) {
  return <Image src={AV(n)} alt="" width={s} height={s} className="hf-face" style={{ width: s, height: s }} />;
}

type Row = { t: string; who: string; n: string; s: string; st: string; tone: "wait" | "visit" | "arr" | "sch" };
const FOLLOW: Row[] = [
  { t: "Today", who: "james", n: "Michael Thomas", s: "Routine review · Dr. Rao", st: "Due today", tone: "wait" },
  { t: "Today", who: "daniel", n: "Daniel Cooper", s: "Treatment continuation · Tom Reyes", st: "Due today", tone: "wait" },
  { t: "Today", who: "emily", n: "Emily Carter", s: "Post-treatment · Dr. Patel", st: "Due today", tone: "wait" },
  { t: "Oct 14", who: "sarah", n: "Sarah Johnson", s: "Post-treatment · Dr. Patel", st: "Upcoming", tone: "sch" },
  { t: "Oct 3", who: "priya", n: "Anita Shah", s: "Recall · Dr. Mehta", st: "Overdue", tone: "visit" },
];

function Frame({ title, head, sub, chips, rows }: { title: string; head: string; sub: string; chips: [string, string][]; rows: Row[] }) {
  return (
    <div className="hf-frame" role="img" aria-label={`${title} screen of the EVOQ app, drawn with sample data`}>
      <div className="hf-fbar">
        <span className="hf-fdots"><i /><i /><i /></span>
        <b>Healthcare Platform</b><span>{title}</span>
        <span className="hf-fuser"><Face n="emily" s={24} /> Dr. Patel</span>
      </div>
      <div className="hf-fbody">
        <div className="hf-fh">
          <div><strong>{head}</strong><small>{sub}</small></div>
          <div className="hf-chips">{chips.map(([n, l]) => <span key={l}><b>{n}</b>{l}</span>)}</div>
        </div>
        <ul className="hf-rows">
          {rows.map((r) => (
            <li key={r.n}>
              <time>{r.t}</time>
              <Face n={r.who} s={30} />
              <span className="hf-who"><b>{r.n}</b><small>{r.s}</small></span>
              <em className={`hf-pill ${r.tone}`}>{r.st}</em>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

const PILLS = ["Calendar", "Online booking", "Patient records", "Enquiries", "Follow-ups", "Campaigns", "Analytics", "AI"];

function Pills() {
  return (
    <div className="hf-pills" role="tablist" aria-label="Features">
      {PILLS.map((t) => <span key={t} role="tab" aria-selected={t === "Follow-ups"} className={`hf-pillt${t === "Follow-ups" ? " on" : ""}`}>{t}</span>)}
    </div>
  );
}

function FeatureText() {
  return (
    <div className="hf-text">
      <h3>Follow-ups</h3>
      <p>See who needs to return or be contacted, and close them out from a single list.</p>
      <ul>
        <li>Due today, overdue, upcoming and completed</li>
        <li>Post-treatment, routine review, treatment continuation and recall</li>
        <li>Open the patient, schedule an appointment or mark complete</li>
      </ul>
    </div>
  );
}

export function HnFoundation() {
  return (
    <div className="hf-root">
      <style>{css}</style>
      <header className="hf-top"><b>Phase 2 review samples, round two</b><span>1 Hero mosaic · 2 Feature panel · 3 Gradient cards · 4 Scrolling cards · 5 Image set · 6 Feature layouts. Nothing here is final copy or final photos.</span></header>

      {/* 1. Hero mosaic */}
      <p className="hf-label">Sample 1. Hero: shapes and distinct photographs, floating cards, icon tiles</p>
      <section className="hf-hero">
        <div className="hf-hcopy">
          <p className="hf-eyebrow">EVOQ Healthcare</p>
          <h1>Enquiries followed up. Appointments organized. Patients kept in touch.</h1>
          <p className="hf-sub">Solutions for clinics and hospitals, from the first enquiry to the follow up visit.</p>
          <div className="hf-btns"><a href="#s2" className="hf-btn">Request a demo</a><a href="#s3" className="hf-btn ghost">See the solutions</a></div>
        </div>
        <div className="hf-mosaic" role="img" aria-label="A mosaic of care team portraits with a clinic activity card">
          <div className="hf-t a"><Image src={HN("hero-portrait-a")} alt="" fill sizes="260px" style={{ objectFit: "cover", objectPosition: "50% 22%" }} /></div>
          <div className="hf-t b"><span><b>20</b>appointments today</span><i><Ico n="cal" s={28} /></i></div>
          <div className="hf-t c"><Image src={HN("hero-man")} alt="" fill sizes="260px" style={{ objectFit: "cover", objectPosition: "50% 20%" }} /></div>
          <div className="hf-t d"><Image src={HN("hero-tree")} alt="" fill sizes="260px" style={{ objectFit: "cover", objectPosition: "50% 30%" }} /></div>
          <span className="hf-ic i1"><Ico n="send" /></span>
          <span className="hf-ic i2"><Ico n="user" /></span>
          <span className="hf-ic i3"><Ico n="heart" /></span>
          <div className="hf-fl f1"><Face n="sarah" s={34} /><span><b>Sarah Johnson</b><small>Waiting 12 min</small></span><em className="hf-pill wait">Start visit</em></div>
          <div className="hf-fl f2"><Ico n="chat" s={18} /><span>Follow-up Agent found 5 patients needing attention</span></div>
        </div>
      </section>

      {/* 2. Feature panel, drawn screen, no button */}
      <p className="hf-label" id="s2">Sample 2. Feature panel: no button, shapes behind the screen, floating cards over it</p>
      <section className="hf-sec">
        <p className="hf-eyebrow center">Features</p>
        <h2 className="hf-h2">What you can do in EVOQ Healthcare.</h2>
        <div className="hf-panel">
          <Pills />
          <div className="hf-split">
            <FeatureText />
            <div className="hf-stage">
              <span className="hf-shape s1" /><span className="hf-shape s2" />
              <Frame title="Follow-ups" head="Patients who need to return or be contacted" sub="Follow-up Agent found 5 patients needing attention." chips={[["3", "Due today"], ["2", "Overdue"], ["5", "Upcoming"]]} rows={FOLLOW} />
              <div className="hf-fl g1"><Ico n="chat" s={18} /><span>Follow-up Agent found 5 patients needing attention</span></div>
              <div className="hf-fl g2"><span className="hf-stack"><Face n="emily" s={30} /><Face n="james" s={30} /><Face n="noah" s={30} /></span><span><b>Assigned to Dr. Rao, Tom Reyes, Dr. Patel</b></span></div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Three gradient cards */}
      <p className="hf-label" id="s3">Sample 3. Three gradient cards: a screen card, a portrait card, a flow card (your reference 4)</p>
      <section className="hf-sec">
        <h2 className="hf-h2 left">A calmer day at the front desk.</h2>
        <div className="hf-three">
          <article>
            <div className="hf-gc g-a">
              <div className="hf-ui">
                <b>Needs attention</b>
                <div className="hf-ur"><Face n="noah" s={34} /><span><b>Noah Dunn</b><small>Consultation · Walk-in · Sep 26</small></span><em className="hf-pill visit">Overdue</em></div>
                <div className="hf-ur"><Face n="liam" s={34} /><span><b>Liam Jensen</b><small>Physiotherapy session · Website form</small></span><em className="hf-pill visit">Overdue</em></div>
                <span className="hf-cur">You</span>
              </div>
            </div>
            <h3>Enquiries get an owner</h3>
            <p>Enquiries from the website, phone and walk ins land in a single list with a named owner and a next follow up date.</p>
          </article>
          <article>
            <div className="hf-gc g-b">
              <span className="hf-bl bl1" /><span className="hf-bl bl2" />
              <div className="hf-arch"><Image src={HN("portrait-card")} alt="A clinic doctor smiling in a bright corridor" fill sizes="260px" style={{ objectFit: "cover", objectPosition: "50% 12%" }} /></div>
              <div className="hf-fl p1"><Ico n="check" s={16} /><span>Visit preparation ready</span></div>
            </div>
            <h3>Ready before the patient arrives</h3>
            <p>Visit Preparation summarizes documented history before an appointment. It does not diagnose, prescribe or recommend treatment.</p>
          </article>
          <article>
            <div className="hf-gc g-c">
              <div className="hf-ev"><i>9:02</i><span><b>Enquiry received</b><small>Website form · Meera Iyer</small></span></div>
              <div className="hf-ev"><i>9:10</i><span><b>Appointment booked</b><small>Skin consultation · Dr. Rao</small></span></div>
              <div className="hf-ev big">
                <i>Oct 14</i><span><b>Follow-up scheduled</b><small>Post-treatment · Dr. Patel</small></span>
                <div className="hf-kv"><span>Type<b>Post-treatment</b></span><span>Owner<b>Assigned</b></span></div>
              </div>
              <span className="hf-plus"><Ico n="plus" s={22} /></span>
            </div>
            <h3>Follow ups stay on the list</h3>
            <p>Overdue and upcoming follow ups sit together by type and owner until a person marks them complete.</p>
          </article>
        </div>
      </section>

      {/* 4. Scrolling cards */}
      <p className="hf-label">Sample 4. Scrolling feature cards on a soft scenic backdrop (your reference 5)</p>
      <section className="hf-sec hf-soft">
        <div className="hf-bigcard">
          <h2 className="hf-h2 left">From the first enquiry to the follow up visit.</h2>
          <div className="hf-track" tabIndex={0} aria-label="Journey cards, scroll sideways">
            <article>
              <div className="hf-sc sc1"><div className="hf-ui sm"><b>New enquiry</b><div className="hf-ur"><Face n="olivia" s={32} /><span><b>Maya Jensen</b><small>Dental consultation · Campaign</small></span></div><div className="hf-tags"><i>New</i><i>Assigned to Meera Iyer</i></div></div></div>
              <h3>Enquiry</h3><p>Enquiries from any source land in the list with a status and an owner.</p>
            </article>
            <article>
              <div className="hf-sc sc2"><div className="hf-ui sm"><b>Choose a time</b><small className="hf-sm">Skin consultation · 2 providers</small><div className="hf-slots"><i>10:00</i><i className="on">10:30</i><i>11:00</i><i>11:30</i></div></div></div>
              <h3>Booking</h3><p>People pick a time from your rules, and it becomes an appointment.</p>
            </article>
            <article>
              <div className="hf-sc sc3"><div className="hf-ui sm"><b>Sarah Johnson</b><small className="hf-sm">Skin: sensitive skin · Signed consent on file</small><div className="hf-bar"><span /></div><small className="hf-sm">Treatment plan, 3 of 6 steps</small></div></div>
              <h3>Visit</h3><p>Alerts, consent and the treatment plan sit on the patient record.</p>
            </article>
            <article>
              <div className="hf-sc sc4"><div className="hf-ui sm"><b>Follow-up</b><div className="hf-ur"><Face n="emily" s={32} /><span><b>Emily Carter</b><small>Post-treatment · Due Oct 14</small></span></div><div className="hf-tags"><i>Open patient</i><i>Complete</i></div></div></div>
              <h3>Follow up</h3><p>The list keeps what is due until a person closes it out.</p>
            </article>
          </div>
        </div>
      </section>

      {/* 5. Image set */}
      <p className="hf-label">Sample 5. Image set for Run 1 (each image is used in one place; Clinics and Hospitals images come in their own runs)</p>
      <section className="hf-sec">
        {([["Main hero", HERO_MOSAIC], ["Five Solutions tabs", SOLUTION_BACKDROPS], ["Solutions page", SOLUTIONS_PAGE]] as const).map(([t, list]) => (
          <div key={t} className="hf-set">
            <h3>{t}</h3>
            <div className="hf-grid">
              {list.map((i) => (
                <figure key={i.src}>
                  <span><Image src={i.src} alt={i.alt} fill sizes="320px" style={{ objectFit: "contain" }} /></span>
                  <figcaption>{i.use}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        ))}
      </section>

      {/* 6. Features section options */}
      <p className="hf-label">Sample 6. Features section: five layout options, all shorter than the current one</p>
      <HnFeatureOptions />
    </div>
  );
}

const css = `
  .hf-root{font-family:var(--font-sans),system-ui,sans-serif;color:${C.DEEP};background:#fff;-webkit-font-smoothing:antialiased;overflow-x:hidden}
  .hf-root *{box-sizing:border-box}
  .hf-top{display:flex;flex-wrap:wrap;gap:6px 18px;align-items:baseline;padding:18px 24px;background:${C.DEEP};color:#fff}
  .hf-top span{font-size:14px;opacity:.8}
  .hf-label{max-width:1240px;margin:36px auto 12px;padding:0 24px;font-size:13px;font-weight:700;letter-spacing:.04em;text-transform:uppercase;color:${C.SOFT}}
  .hf-eyebrow{margin:0 0 14px;font-size:13px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:${C.BLUE}}
  .hf-eyebrow.center{text-align:center}
  .hf-face{border-radius:50%;object-fit:cover;flex:none;box-shadow:0 0 0 2px #fff}
  .hf-pill{flex:none;font-style:normal;padding:5px 11px;border-radius:999px;font-size:12px;font-weight:700;white-space:nowrap}
  .hf-pill.wait{background:#FEF3C7;color:#8A5A00}.hf-pill.visit{background:#E0ECFB;color:#1F62B3}.hf-pill.arr{background:#DDF5F0;color:#0F6B60}.hf-pill.sch{background:#EEF1F4;color:#4A5764}
  .hf-fl{position:absolute;display:flex;align-items:center;gap:10px;padding:10px 14px;border-radius:16px;background:rgba(255,255,255,.92);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);box-shadow:0 14px 34px rgba(16,42,67,.18),inset 0 0 0 1px rgba(255,255,255,.8);font-size:13px;color:${C.NAVY}}
  .hf-fl span{display:grid}.hf-fl b{font-size:13.5px;color:${C.DEEP}}.hf-fl small{font-size:12px;color:${C.SOFT}}

  /* hero */
  .hf-hero{position:relative;margin:0 24px;border-radius:40px;overflow:hidden;display:grid;grid-template-columns:minmax(0,.95fr) minmax(0,1.05fr);gap:24px;align-items:center;padding:64px 64px 64px 72px;min-height:620px;isolation:isolate;
    background:radial-gradient(60% 70% at 85% 20%,rgba(109,204,195,.28),transparent 70%),radial-gradient(50% 60% at 10% 90%,rgba(24,184,209,.16),transparent 70%),linear-gradient(135deg,#F4FBFA,#EEF6FF)}
  .hf-hero::before{content:"";position:absolute;inset:0;z-index:-1;opacity:.5;background-image:linear-gradient(rgba(16,42,67,.05) 1px,transparent 1px),linear-gradient(90deg,rgba(16,42,67,.05) 1px,transparent 1px);background-size:44px 44px;-webkit-mask-image:radial-gradient(70% 80% at 70% 40%,#000,transparent);mask-image:radial-gradient(70% 80% at 70% 40%,#000,transparent)}
  .hf-hcopy h1{margin:0;font-family:var(--font-display),system-ui,sans-serif;font-size:clamp(34px,4.2vw,54px);line-height:1.06;letter-spacing:-.02em;font-weight:700;max-width:19ch;text-wrap:balance}
  .hf-sub{margin:20px 0 0;font-size:18px;line-height:1.55;color:${C.NAVY};max-width:44ch}
  .hf-btns{display:flex;flex-wrap:wrap;gap:12px;margin-top:30px}
  .hf-btn{display:inline-flex;align-items:center;justify-content:center;min-height:48px;padding:0 26px;border-radius:999px;background:${C.BLUE};color:#fff;font-size:15.5px;font-weight:700;text-decoration:none;box-shadow:0 8px 22px rgba(32,100,182,.28)}
  .hf-btn.ghost{background:#fff;color:${C.DEEP};box-shadow:inset 0 0 0 1px rgba(16,42,67,.14)}
  .hf-mosaic{position:relative;justify-self:end;width:min(560px,100%);aspect-ratio:1/1.02;display:grid;grid-template-columns:repeat(6,1fr);grid-template-rows:repeat(6,1fr);gap:14px}
  .hf-t{position:relative;overflow:hidden;border-radius:28px;box-shadow:0 18px 40px rgba(16,42,67,.14)}
  .hf-t.a{grid-area:1/1/5/4;background:#BFE8E2}
  .hf-t.b{grid-area:1/4/3/7;background:linear-gradient(135deg,#2064B6,#18B8D1);color:#fff;padding:18px 20px;display:flex;flex-direction:column;justify-content:space-between}
  .hf-t.b span{display:grid;font-size:13.5px;line-height:1.3}.hf-t.b span b{font-family:var(--font-display),system-ui,sans-serif;font-size:44px;line-height:1;font-weight:700}
  .hf-t.b i{position:absolute;right:16px;top:16px;display:grid;place-items:center;width:46px;height:46px;border-radius:14px;background:rgba(255,255,255,.2)}
  .hf-t.c{grid-area:3/4/7/7;background:#DDEBFA}
  .hf-t.d{grid-area:5/1/7/4;background:#F6E7D3}
  .hf-ic{position:absolute;display:grid;place-items:center;width:54px;height:54px;border-radius:16px;box-shadow:0 12px 26px rgba(16,42,67,.2)}
  .hf-ic.i1{left:-10px;top:8%;background:${C.BLUE};color:#fff}
  .hf-ic.i2{left:41%;top:46%;background:#FFD66B;color:${C.DEEP}}
  .hf-ic.i3{right:-8px;bottom:19%;background:#fff;color:${C.BLUE}}
  .hf-fl.f1{left:-28px;bottom:9%;min-width:290px}
  .hf-fl.f2{right:10px;bottom:-30px;max-width:270px;line-height:1.35}

  /* sections */
  .hf-sec{max-width:1240px;margin:0 auto;padding:56px 24px}
  .hf-soft{max-width:none;background:linear-gradient(180deg,#F4FBFA,#EEF6FF)}
  .hf-h2{margin:0 0 36px;text-align:center;font-family:var(--font-display),system-ui,sans-serif;font-size:clamp(28px,3.4vw,44px);line-height:1.1;letter-spacing:-.015em;font-weight:700;text-wrap:balance}
  .hf-h2.left{text-align:left;max-width:18ch}

  /* feature panel */
  .hf-panel{position:relative;padding:32px;border-radius:40px;overflow:hidden;background:linear-gradient(135deg,#EEF6FF,#E3F2F7 55%,#EAF8F4);box-shadow:inset 0 0 0 1px rgba(16,42,67,.06)}
  .hf-panel::before{content:"";position:absolute;inset:0;opacity:.55;background-image:linear-gradient(rgba(16,42,67,.045) 1px,transparent 1px),linear-gradient(90deg,rgba(16,42,67,.045) 1px,transparent 1px);background-size:40px 40px;-webkit-mask-image:radial-gradient(80% 90% at 70% 60%,#000,transparent);mask-image:radial-gradient(80% 90% at 70% 60%,#000,transparent)}
  .hf-panel>*{position:relative}
  .hf-pills{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none;justify-content:center;padding:2px 2px 6px}
  .hf-pills::-webkit-scrollbar{display:none}
  .hf-pillt{flex:none;padding:11px 20px;border-radius:999px;background:#fff;font-size:14.5px;font-weight:600;color:${C.NAVY};box-shadow:inset 0 0 0 1px rgba(16,42,67,.1)}
  .hf-pillt.on{background:${C.BLUE};color:#fff;box-shadow:0 6px 16px rgba(32,100,182,.3)}
  .hf-split{display:grid;grid-template-columns:minmax(0,.75fr) minmax(0,1.25fr);gap:48px;align-items:center;margin-top:36px}
  .hf-text h3{margin:0 0 14px;font-family:var(--font-display),system-ui,sans-serif;font-size:30px;line-height:1.15;font-weight:700}
  .hf-text p{margin:0 0 18px;font-size:17px;line-height:1.6;color:${C.NAVY}}
  .hf-text ul{margin:0;padding:0;list-style:none;display:grid;gap:12px}
  .hf-text li{position:relative;padding-left:30px;font-size:15.5px;line-height:1.5;color:${C.INK}}
  .hf-text li::before{content:"";position:absolute;left:0;top:2px;width:20px;height:20px;border-radius:50%;background:${C.MINT} url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20'%3E%3Cpath d='M5.5 10.5l3 3 6-6.5' fill='none' stroke='%23102A43' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E") center/20px no-repeat}
  .hf-stage{position:relative;padding:62px 0 44px 28px}
  .hf-shape{position:absolute;z-index:0}
  .hf-shape.s1{right:-14px;top:6px;width:68%;height:78%;border-radius:36px;background:linear-gradient(160deg,#BFD9FB,#9CCBF0)}
  .hf-shape.s2{left:0;bottom:6px;width:120px;height:120px;border-radius:50%;background:#6DCCC3;opacity:.75}
  .hf-stage .hf-frame{position:relative;z-index:1}
  .hf-fl.g1{z-index:2;left:-6px;top:6px;max-width:250px;line-height:1.35}
  .hf-fl.g2{z-index:2;right:14px;bottom:2px}
  .hf-fl .hf-stack{display:flex}.hf-stack .hf-face+.hf-face{margin-left:-10px}

  /* frame */
  .hf-frame{border-radius:20px;background:#fff;overflow:hidden;box-shadow:0 30px 70px rgba(16,42,67,.2),0 0 0 1px rgba(16,42,67,.08)}
  .hf-fbar{display:flex;align-items:center;gap:12px;padding:12px 16px;background:#F7FAFB;border-bottom:1px solid ${C.LINE};font-size:13px;color:${C.SOFT}}
  .hf-fbar b,.hf-fbar span,.hf-who b{white-space:nowrap}
  .hf-fbar b{color:${C.DEEP};font-size:13.5px}
  .hf-fdots{display:flex;gap:5px}.hf-fdots i{width:9px;height:9px;border-radius:50%;background:#D6DEE4}
  .hf-fuser{margin-left:auto;display:flex;align-items:center;gap:8px;font-size:12.5px;color:${C.DEEP}}
  .hf-fbody{padding:22px 22px 24px}
  .hf-fh{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-start;gap:14px;margin-bottom:16px}
  .hf-fh strong{display:block;font-family:var(--font-display),system-ui,sans-serif;font-size:19px;line-height:1.25}
  .hf-fh small{display:block;margin-top:4px;font-size:13px;color:${C.SOFT}}
  .hf-chips{display:flex;gap:8px;flex-wrap:wrap}
  .hf-chips span{display:inline-flex;align-items:baseline;gap:6px;padding:7px 12px;border-radius:12px;background:#F1F5F7;font-size:12.5px;color:${C.SOFT}}
  .hf-chips b{font-size:16px;color:${C.DEEP}}
  .hf-rows{list-style:none;margin:0;padding:0;border:1px solid ${C.LINE};border-radius:14px;overflow:hidden}
  .hf-rows li{display:flex;align-items:center;gap:12px;padding:11px 14px;background:#fff}
  .hf-rows li+li{border-top:1px solid ${C.LINE}}
  .hf-rows time{flex:none;width:46px;font-size:13px;font-weight:600;color:${C.SOFT};font-variant-numeric:tabular-nums}
  .hf-who{display:grid;min-width:0;flex:1}
  .hf-who b{font-size:14px}.hf-who small{font-size:12.5px;color:${C.SOFT};white-space:nowrap;overflow:hidden;text-overflow:ellipsis}

  /* three gradient cards */
  .hf-three{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:24px}
  .hf-three article h3,.hf-track article h3{margin:18px 0 8px;font-size:17px;font-weight:700}
  .hf-three article p,.hf-track article p{margin:0;font-size:14.5px;line-height:1.6;color:${C.SOFT}}
  .hf-gc{position:relative;height:400px;border-radius:28px;overflow:hidden;display:grid;place-items:center;padding:24px}
  .g-a{background:linear-gradient(180deg,#C9DEFB,#F6E9DA)}
  .g-b{background:linear-gradient(180deg,#BBD7FA,#D5E6FC)}
  .g-c{background:linear-gradient(180deg,#F9D9CC,#D3E3FA);align-content:center;gap:12px}
  .hf-ui{position:relative;width:100%;padding:16px;border-radius:18px;background:#fff;box-shadow:0 18px 44px rgba(16,42,67,.16);display:grid;gap:12px}
  .hf-ui>b{font-size:14.5px}
  .hf-ur{display:flex;align-items:center;gap:10px}
  .hf-ur span{display:grid;min-width:0;flex:1}.hf-ur span b{font-size:13.5px}.hf-ur small{font-size:12px;color:${C.SOFT};white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .hf-cur{position:absolute;right:18px;bottom:-16px;padding:6px 14px;border-radius:999px;background:${C.DEEP};color:#fff;font-size:13px;font-weight:700;box-shadow:0 8px 18px rgba(16,42,67,.3)}
  .hf-bl{position:absolute;background:rgba(255,255,255,.55);border-radius:22px}
  .hf-bl.bl1{left:-20px;top:70px;width:150px;height:110px}.hf-bl.bl2{right:-24px;bottom:60px;width:130px;height:120px}
  .hf-arch{position:relative;width:78%;height:88%;border-radius:999px 999px 28px 28px;overflow:hidden;box-shadow:0 18px 44px rgba(16,42,67,.2);align-self:end;margin-bottom:-24px}
  .hf-fl.p1{left:14px;top:34px}
  .hf-ev{position:relative;display:flex;align-items:center;gap:12px;width:100%;padding:12px 14px;border-radius:16px;background:#fff;box-shadow:0 10px 26px rgba(16,42,67,.12);flex-wrap:wrap}
  .hf-ev i{font-style:normal;padding:4px 9px;border-radius:8px;background:#F1F5F7;font-size:12px;font-weight:700;color:${C.SOFT}}
  .hf-ev>span{display:grid}.hf-ev>span b{font-size:13.5px}.hf-ev small{font-size:12px;color:${C.SOFT}}
  .hf-kv{display:flex;gap:10px;width:100%;padding-top:10px;border-top:1px dashed ${C.LINE}}
  .hf-kv span{display:grid;font-size:12px;color:${C.SOFT}}.hf-kv b{font-size:12.5px;color:${C.DEEP}}
  .hf-plus{display:grid;place-items:center;justify-self:center;width:46px;height:46px;border-radius:50%;background:${C.DEEP};color:#fff;box-shadow:0 10px 22px rgba(16,42,67,.3)}

  /* scrolling cards */
  .hf-bigcard{max-width:1240px;margin:0 auto;padding:48px 0 40px 48px;border-radius:40px;background:#fff;box-shadow:0 30px 70px rgba(16,42,67,.1),0 0 0 1px rgba(16,42,67,.05);overflow:hidden}
  .hf-bigcard .hf-h2{margin-bottom:32px}
  .hf-track{display:flex;gap:24px;overflow-x:auto;padding:4px 48px 8px 0;scroll-snap-type:x mandatory;scrollbar-width:none}
  .hf-track::-webkit-scrollbar{display:none}
  .hf-track article{flex:0 0 min(380px,78%);scroll-snap-align:start}
  .hf-sc{position:relative;height:300px;border-radius:24px;overflow:hidden;display:grid;place-items:center;padding:28px;isolation:isolate}
  .hf-sc::before{content:"";position:absolute;inset:-20px;z-index:-2;background-size:cover;background-position:center;filter:blur(14px) saturate(1.1)}
  .hf-sc::after{content:"";position:absolute;inset:0;z-index:-1}
  .sc1::before{background-image:url(/healthcare/hn/sol-relationships.webp)}.sc1::after{background:linear-gradient(180deg,rgba(201,222,251,.78),rgba(235,247,244,.72))}
  .sc2::before{background-image:url(/healthcare/hn/sol-access.webp)}.sc2::after{background:linear-gradient(180deg,rgba(187,215,250,.8),rgba(220,240,232,.72))}
  .sc3::before{background-image:url(/healthcare/hn/sol-engagement.webp)}.sc3::after{background:linear-gradient(180deg,rgba(249,217,204,.78),rgba(211,227,250,.74))}
  .sc4::before{background-image:url(/healthcare/hn/page-insights.webp)}.sc4::after{background:linear-gradient(180deg,rgba(191,232,226,.8),rgba(201,222,251,.74))}
  .hf-ui.sm{padding:14px 16px;gap:10px}
  .hf-sm{font-size:12.5px;color:${C.SOFT}}
  .hf-tags{display:flex;flex-wrap:wrap;gap:6px}.hf-tags i{font-style:normal;padding:5px 10px;border-radius:999px;background:#F1F5F7;font-size:12px;font-weight:600;color:${C.NAVY}}
  .hf-slots{display:flex;gap:6px;flex-wrap:wrap}.hf-slots i{font-style:normal;padding:7px 12px;border-radius:10px;background:#F1F5F7;font-size:12.5px;font-weight:700;color:${C.NAVY}}.hf-slots i.on{background:${C.BLUE};color:#fff}
  .hf-bar{height:8px;border-radius:99px;background:#E6EDF2;overflow:hidden}.hf-bar span{display:block;width:50%;height:100%;background:${C.MINT}}

  .hf-set{margin-bottom:28px}.hf-set h3{margin:0 0 14px;font-size:18px}
  .hf-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:16px}
  .hf-grid figure{margin:0}.hf-grid figure span{position:relative;display:block;aspect-ratio:4/3;border-radius:18px;overflow:hidden;background:#F1F5F7}
  .hf-grid figcaption{margin-top:8px;font-size:12.5px;color:${C.SOFT};line-height:1.4}
  @media (max-width:1000px){
    .hf-hero{grid-template-columns:1fr;padding:44px 24px 56px;margin:0 12px;border-radius:30px}
    .hf-mosaic{justify-self:center;margin-top:12px}
    .hf-fl.f1{left:-6px}
    .hf-split{grid-template-columns:1fr;gap:28px}
    .hf-panel{padding:22px 16px;border-radius:28px}
    .hf-pills{justify-content:flex-start}
    .hf-stage{padding:30px 0 36px 0}
    .hf-three{grid-template-columns:1fr}
    .hf-bigcard{padding:32px 0 28px 20px;border-radius:28px}
  }
  @media (max-width:520px){
    .hf-fl.f1{min-width:0;left:0;right:30%}
    .hf-fl.f2{right:0;max-width:210px}
    .hf-who small{white-space:normal}
    .hf-rows li{flex-wrap:wrap;gap:6px 10px;padding:10px}
    .hf-rows time{width:38px}
    .hf-who{flex:1 1 calc(100% - 90px)}
    .hf-rows .hf-pill{margin-left:88px}
    .hf-fuser{font-size:0}
    .hf-fbar{gap:8px}
    .hf-fbody{padding:16px 14px 18px}
    .hf-btn{width:100%}
    .hf-t.b span b{font-size:32px}
    .hf-t.b{padding:12px 14px}
    .hf-fl.g1{left:0}
    .hf-fl.g2{right:0}
  }
`;
