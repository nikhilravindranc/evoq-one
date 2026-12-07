import Image from "next/image";
import type { ReactNode } from "react";
import { T } from "./hnTheme";

/* The screen kit (docs/healthcare-landing-plan.md, section 7). Each screen is the EVOQ demo app redrawn as code: our own light frame with a
   slim header and no sidebar, text 12px or larger, real counts and the app's own sample names, never a cropped capture. Every figure on
   these screens is read from the app (https://healthcare-unified-platform.vercel.app/): Today, Enquiries (Flow view) and Analytics.
   The frame is a size container, so each screen re-flows to its own width instead of shrinking. Render <ScreenStyles /> once per page. */

const FACE: Record<string, string> = {
  "Sarah Johnson": "sarah", "David Wilson": "james", "Michael Thomas": "noah", "Priya Menon": "priya", "Marcus Lee": "rohan",
  "Caleb Frost": "daniel", "Henry Larsen": "liam", "Nina Frost": "sophia", "Dr. Patel": "emily", "Maya Okafor": "ava-b",
  "Anita Shah": "sophia", "Grace Nguyen": "emma-b", "Olivia Bennett": "olivia", "Rahul Verma": "rohan", "Daniel Cooper": "daniel", "Emily Carter": "emily", "Meera Iyer": "olivia", "Tom Reyes": "james",
};
export function Face({ name, s = 30 }: { name: string; s?: number }) {
  return <Image src={`/healthcare/avatars/${FACE[name] ?? "emily"}.jpg`} alt="" width={s} height={s} className="sk-face" style={{ width: s, height: s }} />;
}

export function Frame({ page, user = "Dr. Patel", children, label }: { page: string; user?: string; children: ReactNode; label: string }) {
  return (
    <div className="sk-frame" role="img" aria-label={label}>
      <div className="sk-bar">
        <span className="sk-dots"><i /><i /><i /></span>
        <b>Healthcare Platform</b><span className="sk-page">{page}</span>
        <span className="sk-user"><Face name={user} s={24} /><span>{user}</span></span>
      </div>
      <div className="sk-body">{children}</div>
    </div>
  );
}

export type Tone = "wait" | "visit" | "arr" | "sch" | "over" | "new";
export const Pill = ({ tone, children }: { tone: Tone; children: ReactNode }) => <em className={`sk-pill ${tone}`}>{children}</em>;

/* ---------- Today (Owner, the app's overview) ---------- */
const TODAY_ROWS: { t: string; n: string; s: string; st: string; tone: Tone; tag?: string }[] = [
  { t: "10:00", n: "Sarah Johnson", s: "Injectable treatment · Dr. Patel", st: "Waiting 12 min", tone: "wait", tag: "VIP" },
  { t: "10:00", n: "David Wilson", s: "Physiotherapy session · Dr. Mehta", st: "In visit", tone: "visit" },
  { t: "10:15", n: "Michael Thomas", s: "Follow-up · Dr. Rao", st: "Waiting 5 min", tone: "wait" },
  { t: "10:45", n: "Priya Menon", s: "Treatment review · Dr. Patel", st: "Arrived", tone: "arr" },
  { t: "11:00", n: "Marcus Lee", s: "Skin consultation · Dr. Rao", st: "Scheduled", tone: "sch", tag: "New" },
];
const ATTENTION = [
  "2 follow-ups overdue",
  "1 patient waiting more than 10 minutes",
  "1 no-show recorded, Rahul Verma, 9:45 AM",
  "2 low stock alerts, Hyaluronic acid filler, 6 ml remaining",
];

export function TodayScreen() {
  return (
    <Frame page="Today" label="The Today screen of the EVOQ app, redrawn with sample data: 20 appointments, 8 arrived, 3 waiting, the schedule and what needs attention.">
      <div className="sk-head">
        <div><strong>Good morning, Dr. Patel</strong><small>Sarah Johnson has been waiting 12 minutes. Worth starting there.</small></div>
        <div className="sk-chips"><span><b>20</b>Appointments</span><span><b>8</b>Arrived</span><span><b>3</b>Waiting</span><span><b>1</b>In progress</span></div>
      </div>
      <div className="sk-two">
        <section aria-label="Today's schedule">
          <h4>Today&apos;s schedule</h4>
          <ul className="sk-rows">
            {TODAY_ROWS.map((r) => (
              <li key={r.n}>
                <time>{r.t}</time><Face name={r.n} />
                <span className="sk-who"><b>{r.n}{r.tag ? <i className="sk-tag">{r.tag}</i> : null}</b><small>{r.s}</small></span>
                <Pill tone={r.tone}>{r.st}</Pill>
              </li>
            ))}
          </ul>
          <p className="sk-more">View all appointments (20)</p>
        </section>
        <section aria-label="Needs attention" className="sk-att">
          <h4>Needs attention <span>7</span></h4>
          <ul>{ATTENTION.map((a) => <li key={a}>{a}</li>)}</ul>
        </section>
      </div>
    </Frame>
  );
}

/* ---------- Enquiries, Flow view ---------- */
const SOURCES = [
  { n: "Website form", total: 17, booked: "18%", c: "#7FA7E8", to: [5, 6, 3, 2, 1] },
  { n: "Walk-in", total: 9, booked: "0%", c: "#A9C9F2", to: [2, 5, 0, 1, 1] },
  { n: "Campaign", total: 8, booked: "50%", c: "#6DCCC3", to: [1, 2, 4, 0, 1] },
  { n: "Phone call", total: 6, booked: "17%", c: "#B9B3EA", to: [2, 1, 1, 1, 1] },
  { n: "Social media", total: 5, booked: "40%", c: "#F2C07A", to: [1, 0, 2, 0, 2] },
  { n: "Patient referral", total: 3, booked: "33%", c: "#9AD7B0", to: [1, 1, 1, 0, 0] },
];
const STATUSES = [
  { n: "New", total: 12, share: "25%", c: "#A7B8F0" },
  { n: "Contacted", total: 15, share: "31%", c: "#5C93D8" },
  { n: "Appointment booked", total: 11, share: "23%", c: "#2E9E87" },
  { n: "Closed", total: 4, share: "8%", c: "#9AA7B2" },
  { n: "Not converted", total: 6, share: "13%", c: "#EDB04A" },
];

const SK = (() => {
  const W = 700, H = 330, lx = 168, rx = 470, bw = 10, unit = 5.1, lgap = 14;
  const lh = SOURCES.reduce((sum, x) => sum + x.total * unit, 0) + lgap * (SOURCES.length - 1);
  const rgap = (lh - STATUSES.reduce((sum, x) => sum + x.total * unit, 0)) / (STATUSES.length - 1);
  const top = (H - lh) / 2;
  const lPos: number[] = [];
  let y = top;
  for (const s of SOURCES) { lPos.push(y); y += s.total * unit + lgap; }
  const rPos: number[] = [];
  y = top;
  for (const s of STATUSES) { rPos.push(y); y += s.total * unit + rgap; }
  const rFill = STATUSES.map(() => 0);
  const bands: { d: string; c: string; k: string }[] = [];
  SOURCES.forEach((s, i) => {
    let off = 0;
    s.to.forEach((v, j) => {
      if (!v) return;
      const h = v * unit, y0 = lPos[i] + off, y1 = rPos[j] + rFill[j];
      off += h; rFill[j] += h;
      const x0 = lx + bw, x1 = rx, m = (x0 + x1) / 2;
      bands.push({ k: `${i}-${j}`, c: s.c, d: `M${x0} ${y0} C${m} ${y0},${m} ${y1},${x1} ${y1} L${x1} ${y1 + h} C${m} ${y1 + h},${m} ${y0 + h},${x0} ${y0 + h} Z` });
    });
  });
  return { W, H, lx, rx, bw, unit, lPos, rPos, bands };
})();

function Sankey() {
  const { W, H, lx, rx, bw, unit, lPos, rPos, bands } = SK;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="sk-sankey" aria-hidden="true">
      {bands.map((b) => <path key={b.k} d={b.d} fill={b.c} opacity=".55" />)}
      {SOURCES.map((s, i) => (
        <g key={s.n}>
          <rect x={lx} y={lPos[i]} width={bw} height={s.total * unit} rx="3" fill="#2064B6" />
          <text x={lx - 12} y={lPos[i] + s.total * unit / 2 - 2} textAnchor="end" className="sk-sn">{s.n}</text>
          <text x={lx - 12} y={lPos[i] + s.total * unit / 2 + 15} textAnchor="end" className="sk-ss">{s.total} · {s.booked} booked</text>
        </g>
      ))}
      {STATUSES.map((s, i) => (
        <g key={s.n}>
          <rect x={rx} y={rPos[i]} width={bw} height={s.total * unit} rx="3" fill={s.c} />
          <text x={rx + bw + 12} y={rPos[i] + s.total * unit / 2 - 2} className="sk-sn">{s.n}</text>
          <text x={rx + bw + 12} y={rPos[i] + s.total * unit / 2 + 15} className="sk-ss">{s.total} · {s.share}</text>
        </g>
      ))}
    </svg>
  );
}

export function EnquiriesFlowScreen() {
  return (
    <Frame page="Enquiries" label="The Enquiries screen of the EVOQ app in its Flow view, redrawn with sample data: 48 enquiries from six sources, 23 percent booked.">
      <div className="sk-head">
        <div><strong>Enquiries</strong><small>People who have asked about your services, from first contact to booked appointment</small></div>
        <div className="sk-chips"><span><b>48</b>All enquiries</span><span><b>12</b>New</span><span><b>11</b>Booked</span></div>
      </div>
      <div className="sk-seg" aria-hidden="true"><span>List</span><span>Board</span><span className="on">Flow</span></div>
      <div className="sk-two flow">
        <section aria-label="Where enquiries come from and where they end up" className="sk-panel">
          <h4>Where enquiries come from and where they end up</h4>
          <p className="sk-sub">48 enquiries · 23% booked · Last 90 days</p>
          <Sankey />
          <ul className="sk-bars" aria-hidden="true">
            {SOURCES.map((s) => (
              <li key={s.n}><span>{s.n}</span><i style={{ width: `${(s.total / 17) * 100}%`, background: s.c }} /><b>{s.total}</b></li>
            ))}
          </ul>
        </section>
        <section aria-label="Enquiries in view" className="sk-panel sk-list">
          <h4>All enquiries in view</h4>
          <ul>
            {[
              { n: "Caleb Frost", s: "Consultation · Walk-in · Oct 6", st: "Contacted", f: "Follow up on questions · Oct 5 (overdue)" },
              { n: "Henry Larsen", s: "Physiotherapy session · Website form · Oct 5", st: "New", f: "Make first contact · Oct 5 (overdue)" },
            ].map((e) => (
              <li key={e.n}>
                <div className="r"><Face name={e.n} s={28} /><span className="sk-who"><b>{e.n}</b><small>{e.s}</small></span><Pill tone={e.st === "New" ? "new" : "visit"}>{e.st}</Pill></div>
                <p className="od">{e.f}</p>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </Frame>
  );
}

/* ---------- Enquiries, List view (a table of enquiries with source, status, next step and owner) ---------- */
const ENQ: { n: string; s: string; src: string; st: string; next: string; od?: boolean; who: string }[] = [
  { n: "Owen Reeves", s: "General enquiry", src: "Website form · Oct 6", st: "New", next: "Make first contact · Oct 8", who: "Meera Iyer" },
  { n: "Maya Jensen", s: "Dental consultation", src: "Campaign · Oct 6", st: "New", next: "Make first contact · Oct 6", od: true, who: "Meera Iyer" },
  { n: "Caleb Frost", s: "Consultation", src: "Walk in · Oct 6", st: "Contacted", next: "Follow up on questions · Oct 5", od: true, who: "Meera Iyer" },
  { n: "Caleb Quinn", s: "Dental consultation", src: "Campaign · Oct 6", st: "Booked", next: "Appointment booked", who: "Meera Iyer" },
];

export function EnquiriesListScreen() {
  return (
    <Frame page="Enquiries" label="The Enquiries screen of the EVOQ app in its List view, redrawn with sample data: 48 enquiries, 12 new, 11 booked.">
      <div className="sk-head">
        <div><strong>Enquiries</strong><small>People who have asked about your services, from first contact to booked appointment</small></div>
        <div className="sk-chips"><span><b>48</b>All enquiries</span><span><b>12</b>New</span><span><b>11</b>Booked</span></div>
      </div>
      <div className="sk-seg" aria-hidden="true"><span className="on">List</span><span>Board</span><span>Flow</span></div>
      <div className="sk-panel sk-enq">
        <div className="sk-enq-h" aria-hidden="true"><span>Patient</span><span>Source</span><span>Status</span><span>Next step</span><span>Owner</span></div>
        <ul>
          {ENQ.map((e) => (
            <li key={e.n}>
              <span className="p"><Face name={e.n} s={28} /><span className="sk-who"><b>{e.n}</b><small>{e.s}</small></span></span>
              <span>{e.src}</span>
              <span><Pill tone={e.st === "New" ? "new" : e.st === "Booked" ? "arr" : "visit"}>{e.st}</Pill></span>
              <span className={e.od ? "od" : ""}>{e.next}{e.od ? " (overdue)" : ""}</span>
              <span className="o"><Face name={e.who} s={24} />{e.who.split(" ")[0]}</span>
            </li>
          ))}
        </ul>
      </div>
    </Frame>
  );
}

/* ---------- Analytics, Overview ---------- */
const FIGS = [
  { n: "27", l: "Appointments", d: "Appointment records dated in the range, all statuses." },
  { n: "14", l: "Attended", d: "Arrived, waiting, in visit or completed, up to today." },
  { n: "3", l: "Cancelled or no-show", d: "Cancelled plus no-show in the range." },
  { n: "11", l: "Visits completed", d: "Of 12 visits dated in the range. A visit is care delivered; an appointment is a booking." },
];
const QUESTIONS = [
  { g: "Clinic", t: "Clinic overview", q: "How is the clinic day-to-day: bookings, attendance, visits, follow-ups and exceptions?" },
  { g: "Clinic", t: "Appointment analytics", q: "How many appointments are booked, confirmed, attended, cancelled or missed, and when is demand?" },
  { g: "Patients", t: "Patient analytics", q: "Who is new or returning, how often do patients come, who rebooks, and who has gone quiet?" },
];

export function AnalyticsScreen() {
  return (
    <Frame page="Analytics" label="The Analytics overview of the EVOQ app, redrawn with sample data: 27 appointments, 14 attended, 3 cancelled or no-show, 11 visits completed, and the questions each report answers.">
      <div className="sk-head one"><div><strong>Analytics</strong><small>Understand clinic performance, patient activity, and growth.</small></div></div>
      <div className="sk-tabs" aria-hidden="true">{["Overview", "Clinic", "Patients", "Acquisition", "Services", "Capacity", "Financials"].map((t, i) => <span key={t} className={i === 0 ? "on" : ""}>{t}</span>)}</div>
      <div className="sk-filters" aria-hidden="true"><span>Last 30 days</span><span>All locations</span><small>Sep 8 to Oct 7, 2026</small></div>
      <section aria-label="Clinic overview" className="sk-panel">
        <h4>Clinic overview</h4>
        <p className="sk-sub">From the appointment, visit and follow-up records in the range.</p>
        <div className="sk-figs">{FIGS.map((f) => <div key={f.l}><b>{f.n}</b><span>{f.l}</span><small>{f.d}</small></div>)}</div>
      </section>
      <section aria-label="Questions the reports answer" className="sk-qs">
        <h4>Analytics</h4>
        <p className="sk-sub">Each one answers a specific question. Nothing is shown that the records cannot support.</p>
        {QUESTIONS.map((q) => <div key={q.t} className="sk-q"><i>{q.g}</i><b>{q.t}</b><small>{q.q}</small></div>)}
      </section>
    </Frame>
  );
}

export function ScreenStyles() {
  return <style>{css}</style>;
}

const css = `
  .sk-frame{container-type:inline-size;border-radius:20px;background:#fff;overflow:hidden;box-shadow:0 30px 70px rgba(16,42,67,.2),0 0 0 1px rgba(16,42,67,.08);font-family:var(--font-sans),system-ui,sans-serif;color:${T.navy};text-align:left}
  .sk-frame *{box-sizing:border-box}
  .sk-bar{display:flex;align-items:center;gap:12px;padding:12px 16px;background:#F7FAFB;border-bottom:1px solid ${T.line};font-size:13px;color:${T.soft}}
  .sk-bar b{color:${T.navy};font-size:13.5px;white-space:nowrap}
  .sk-page{white-space:nowrap}
  .sk-dots{display:flex;gap:5px}.sk-dots i{width:9px;height:9px;border-radius:50%;background:#D6DEE4}
  .sk-user{margin-left:auto;display:flex;align-items:center;gap:8px;font-size:12.5px;color:${T.navy};white-space:nowrap}
  .sk-face{border-radius:50%;object-fit:cover;flex:none}
  .sk-body{padding:20px 22px 22px;display:grid;gap:14px}
  .sk-head{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-start;gap:12px}
  .sk-head strong{display:block;font-family:var(--font-display),system-ui,sans-serif;font-size:20px;line-height:1.25}
  .sk-head small{display:block;margin-top:4px;font-size:13px;line-height:1.4;color:${T.soft};max-width:46ch}
  .sk-chips{display:flex;gap:8px;flex-wrap:wrap}
  .sk-chips span{display:inline-flex;align-items:baseline;gap:6px;padding:7px 12px;border-radius:12px;background:#F1F5F7;font-size:12.5px;color:${T.soft};white-space:nowrap}
  .sk-chips b{font-size:16px;color:${T.navy}}
  .sk-two{display:grid;grid-template-columns:minmax(0,1.5fr) minmax(0,1fr);gap:14px;align-items:start}
  .sk-two.flow{grid-template-columns:1fr}
  .sk-body h4{margin:0 0 10px;font-size:14.5px;font-weight:700;color:${T.navy}}
  .sk-rows{list-style:none;margin:0;padding:0;border:1px solid ${T.line};border-radius:14px;overflow:hidden}
  .sk-rows li{display:flex;align-items:center;gap:12px;padding:10px 14px;background:#fff}
  .sk-rows li+li{border-top:1px solid ${T.line}}
  .sk-rows time{flex:none;width:44px;font-size:13px;font-weight:600;color:${T.soft};font-variant-numeric:tabular-nums}
  .sk-who{display:grid;min-width:0;flex:1}
  .sk-who b{font-size:14px;white-space:nowrap}
  .sk-who small{font-size:12.5px;color:${T.soft};white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .sk-tag{margin-left:8px;padding:2px 8px;border-radius:999px;background:${T.blueMist};color:${T.blue};font-style:normal;font-size:12px;font-weight:700}
  .sk-pill{flex:none;font-style:normal;padding:5px 11px;border-radius:999px;font-size:12px;font-weight:700;white-space:nowrap}
  .sk-pill.wait{background:#FEF3C7;color:#8A5A00}.sk-pill.visit{background:#E0ECFB;color:#1F62B3}.sk-pill.arr{background:#DDF5F0;color:#0F6B60}.sk-pill.sch{background:#EEF1F4;color:#4A5764}.sk-pill.new{background:#EDE9FB;color:#5B3FC4}.sk-pill.over{background:#FDE8E4;color:#B23A0E}
  .sk-more{margin:10px 2px 0;font-size:13px;font-weight:700;color:${T.blue}}
  .sk-att{padding:14px 16px;border-radius:14px;background:#FFF7E8}
  .sk-att h4 span{margin-left:6px;padding:2px 8px;border-radius:999px;background:#F5D9A1;font-size:12px;color:#5B3D00}
  .sk-att ul{margin:0;padding:0;list-style:none;display:grid;gap:10px}
  .sk-att li{position:relative;padding-left:16px;font-size:13px;line-height:1.4;color:#7A5200}
  .sk-att li::before{content:"";position:absolute;left:0;top:6px;width:7px;height:7px;border-radius:50%;background:#E5A12A}
  .sk-seg{display:inline-flex;justify-self:start;padding:3px;border-radius:12px;background:#F1F5F7;font-size:12.5px;font-weight:700;color:${T.soft}}
  .sk-seg span{padding:6px 14px;border-radius:9px}.sk-seg .on{background:#fff;color:${T.blue};box-shadow:0 1px 3px rgba(16,42,67,.15)}
  .sk-panel{padding:16px;border-radius:16px;background:#fff;box-shadow:inset 0 0 0 1px ${T.line}}
  .sk-sub{margin:-4px 0 10px;font-size:12.5px;line-height:1.45;color:${T.soft}}
  .sk-sankey{display:block;width:100%;height:auto}
  .sk-sn{font:700 15px var(--font-sans),system-ui,sans-serif;fill:${T.navy}}
  .sk-ss{font:500 13.5px var(--font-sans),system-ui,sans-serif;fill:${T.soft}}
  .sk-bars{display:none;list-style:none;margin:0;padding:0;gap:8px}
  .sk-bars li{display:grid;grid-template-columns:112px 1fr 24px;align-items:center;gap:10px;font-size:13px}
  .sk-bars i{display:block;height:10px;border-radius:99px}
  .sk-bars b{text-align:right}
  .sk-enq{padding:2px 16px 8px}
  .sk-enq-h,.sk-enq li{display:grid;grid-template-columns:minmax(0,1.5fr) minmax(0,1.05fr) 96px minmax(0,1.7fr) minmax(0,.8fr);gap:12px;align-items:center}
  .sk-enq-h{padding:12px 0 10px;font-size:11.5px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:${T.soft}}
  .sk-enq ul{list-style:none;margin:0;padding:0}
  .sk-enq li{padding:11px 0;border-top:1px solid ${T.line};font-size:13px;color:${T.slate}}
  .sk-enq .p{display:flex;align-items:center;gap:10px;min-width:0}
  .sk-enq .od{color:#B23A0E;font-weight:600}
  .sk-enq .o{display:flex;align-items:center;gap:8px;font-weight:600;color:${T.navy}}
  @media (max-width:760px){.sk-enq-h{display:none}.sk-enq li{grid-template-columns:minmax(0,1fr) auto;gap:6px 12px}.sk-enq li > span:nth-child(2),.sk-enq li > span:nth-child(5){display:none}.sk-enq li > span:nth-child(4){grid-column:1 / -1}}
  .sk-list ul{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px 22px}
  .sk-list li{padding-top:0}
  .sk-list .r{display:flex;align-items:center;gap:10px}
  .sk-list .od{margin:6px 0 0 38px;font-size:12.5px;color:#B23A0E}
  .sk-head.one{margin-bottom:-2px}
  .sk-tabs{display:flex;gap:4px;overflow-x:auto;scrollbar-width:none;border-bottom:1px solid ${T.line}}
  .sk-tabs::-webkit-scrollbar{display:none}
  .sk-tabs span{flex:none;padding:9px 14px;font-size:13px;font-weight:600;color:${T.soft}}
  .sk-tabs .on{color:${T.blue};box-shadow:inset 0 -2.5px 0 ${T.blue}}
  .sk-filters{display:flex;flex-wrap:wrap;align-items:center;gap:8px}
  .sk-filters span{padding:7px 12px;border-radius:10px;background:#fff;box-shadow:inset 0 0 0 1px #CBD5E1;font-size:12.5px;font-weight:600}
  .sk-filters small{font-size:12.5px;color:${T.soft}}
  .sk-figs{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px}
  .sk-figs div{display:grid;gap:2px;align-content:start}
  .sk-figs b{font-family:var(--font-display),system-ui,sans-serif;font-size:32px;line-height:1.1;color:${T.navy}}
  .sk-figs span{font-size:13px;font-weight:700}
  .sk-figs small{font-size:12px;line-height:1.4;color:${T.soft}}
  .sk-qs h4{margin-bottom:6px}
  .sk-q{display:grid;gap:3px;padding:12px 14px;border-radius:12px;box-shadow:inset 0 0 0 1px ${T.line}}
  .sk-q+.sk-q{margin-top:8px}
  .sk-q i{font-style:normal;font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:${T.blue}}
  .sk-q b{font-size:14px}.sk-q small{font-size:12.5px;line-height:1.45;color:${T.soft}}

  @container (max-width:600px){
    .sk-two,.sk-two.flow{grid-template-columns:1fr}
    .sk-figs{grid-template-columns:repeat(2,minmax(0,1fr))}
    .sk-sankey{display:none}
    .sk-bars{display:grid}
  }
  @container (max-width:520px){
    .sk-body{padding:16px 14px 18px}
    .sk-user span{display:none}
    .sk-rows li{flex-wrap:wrap;gap:6px 10px;padding:10px}
    .sk-rows time{width:38px}
    .sk-rows .sk-who{flex:1 1 calc(100% - 90px)}
    .sk-rows .sk-who small{white-space:normal}
    .sk-rows .sk-pill{margin-left:86px}
    .sk-list .od{margin-left:0}
    .sk-list ul{grid-template-columns:1fr}
  }
`;
