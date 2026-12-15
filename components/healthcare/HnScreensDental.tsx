import { useId, type CSSProperties, type ReactNode } from "react";
import { Frame, Pill, type Tone } from "./HnScreens";
import { T } from "./hnTheme";
import { SHAPES, isUpper, rootsFor, toothLabel, toothScale, toothType } from "./hnTeeth";

/* The dental screens. Each one is the dental profile of the EVOQ demo app (https://healthcare-unified-platform.vercel.app/, practice
   "Bayview Dental Group") redrawn as code, with its own words and layout: the tooth chart, the phased treatment plan, the insurance claims,
   the lab cases and the recall list. Every name, amount and date on these screens is read from that app. Patients are shown as initials,
   the way the app shows them. The teeth are drawn from the same geometry the app uses (hnTeeth.ts). */

const DR = "Dr. Marsh";
export const Init = ({ name, big }: { name: string; big?: boolean }) => (
  <i className={`dn-ini${big ? " l" : ""}`} aria-hidden="true">{name.split(" ").slice(0, 2).map((w) => w[0]).join("")}</i>
);
export const Head = ({ title, sub, chips }: { title: string; sub?: string; chips?: [string, string][] }) => (
  <div className="sk-head">
    <div><strong>{title}</strong>{sub ? <small>{sub}</small> : null}</div>
    {chips ? <div className="sk-chips">{chips.map(([n, l]) => <span key={l}><b>{n}</b>{l}</span>)}</div> : null}
  </div>
);

/* ---------- a small table that drops columns as the window narrows ---------- */
type Col = { h: string; cls?: string };
export function Table({ cols, wide, mid, narrow, rows }: { cols: Col[]; wide: string; mid: string; narrow: string; rows: ReactNode[][] }) {
  const vars = { ["--cols" as string]: wide, ["--cols-m" as string]: mid, ["--cols-s" as string]: narrow } as CSSProperties;
  return (
    <div className="dn-tbl" style={vars}>
      <div className="dn-th" aria-hidden="true">{cols.map((c) => <span key={c.h} className={c.cls}>{c.h}</span>)}</div>
      <ul className="dn-t">
        {rows.map((r, i) => (
          <li key={i} className="dn-tr">{r.map((cell, j) => <span key={cols[j].h} className={cols[j].cls}>{cell}</span>)}</li>
        ))}
      </ul>
    </div>
  );
}
export const Who = ({ name, sub, ini = true }: { name: string; sub?: string; ini?: boolean }) => (
  <span className="dn-who">{ini ? <Init name={name} /> : null}<span><b>{name}</b>{sub ? <small>{sub}</small> : null}</span></span>
);
export const Cell = ({ main, sub, tone }: { main: ReactNode; sub?: ReactNode; tone?: "od" }) => <span className="dn-cell"><b className={tone}>{main}</b>{sub ? <small className={tone}>{sub}</small> : null}</span>;

/* ---------- the teeth ---------- */
type Mark = { missing?: boolean; crown?: "done" | "planned"; rct?: "done" | "planned" };
/* what the app records for Elena Rossi: tooth 2 missing, tooth 8 crowned, tooth 19 with a cavity, a planned root canal and a planned crown */
const ELENA: Record<number, Mark> = { 2: { missing: true }, 8: { crown: "done" }, 19: { rct: "planned", crown: "planned" } };
const UPPER = Array.from({ length: 16 }, (_, i) => i + 1);
const LOWER = Array.from({ length: 16 }, (_, i) => 32 - i);

function Tooth({ n, m, u }: { n: number; m?: Mark; u: string }) {
  const shape = SHAPES[toothType(n)];
  const up = isUpper(n);
  const sc = toothScale(n);
  const ghost = !!m?.missing;
  const roots = rootsFor(n);
  return (
    <g transform={`${up ? "" : "translate(0 84) scale(1 -1) "}translate(${(46 - shape.w * sc) / 2} ${84 - 84 * sc}) scale(${sc})`} opacity={ghost ? 0.28 : 1} stroke="#7A6F5A" strokeWidth={1}>
      {roots.map((d, i) => <path key={i} d={d} fill={`url(#${u}r)`} strokeDasharray={ghost ? "3 2" : undefined} />)}
      {m?.rct ? roots.map((_, i) => {
        const x = roots.length === 1 ? shape.w / 2 : (shape.w / (roots.length + 1)) * (i + 1);
        return <path key={`c${i}`} d={`M${x},50 V${12 + (i % 2) * 6}`} stroke="#C0392B" strokeWidth={2} strokeDasharray={m.rct === "planned" ? "3 2" : undefined} fill="none" />;
      }) : null}
      <path d={shape.crown} fill={m?.crown === "done" ? `url(#${u}g)` : `url(#${u}e)`} strokeDasharray={ghost ? "3 2" : undefined} />
      {m?.crown === "planned" ? <path d={shape.crown} fill="none" stroke="#B8932F" strokeWidth={2} strokeDasharray="4 3" /> : null}
    </g>
  );
}

function Defs({ u }: { u: string }) {
  return (
    <defs>
      <linearGradient id={`${u}e`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFFFFF" /><stop offset="1" stopColor="#EDE7DA" /></linearGradient>
      <linearGradient id={`${u}r`} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#E9DCBF" /><stop offset="1" stopColor="#D9C8A2" /></linearGradient>
      <linearGradient id={`${u}g`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#F3DC8E" /><stop offset="1" stopColor="#C9A23C" /></linearGradient>
    </defs>
  );
}

const CW = 46, GAP = 14, AW = 16 * CW + GAP, AH = 238;
const xOf = (i: number) => i * CW + (i >= 8 ? GAP : 0);

function Arch() {
  const u = `dn${useId().replace(/\W/g, "")}`;
  return (
    <svg viewBox={`0 0 ${AW} ${AH}`} className="dn-arch" aria-hidden="true">
      <Defs u={u} />
      <line x1={AW / 2} x2={AW / 2} y1={4} y2={AH - 4} stroke="#D7DCE3" strokeDasharray="4 4" />
      <rect x={xOf(13) + 1} y={116} width={CW - 2} height={AH - 118} rx={8} fill="#E8F1FB" stroke="#2867B2" strokeWidth={1.5} />
      {UPPER.map((n, i) => (
        <g key={n} transform={`translate(${xOf(i)} 0)`}>
          <text x={CW / 2} y={17} textAnchor="middle" className="dn-num">{toothLabel(n)}</text>
          <g transform="translate(0 24)"><Tooth n={n} m={ELENA[n]} u={u} /></g>
        </g>
      ))}
      {LOWER.map((n, i) => (
        <g key={n} transform={`translate(${xOf(i)} 0)`}>
          <g transform="translate(0 124)"><Tooth n={n} m={ELENA[n]} u={u} /></g>
          <text x={CW / 2} y={230} textAnchor="middle" className="dn-num">{toothLabel(n)}</text>
        </g>
      ))}
    </svg>
  );
}

/* tooth 19 on its own, shown in place of the full chart when the window is narrow */
function ToothClose() {
  const u = `dn${useId().replace(/\W/g, "")}`;
  return (
    <svg viewBox="-6 -4 58 100" className="dn-one" aria-hidden="true">
      <Defs u={u} />
      <Tooth n={19} m={ELENA[19]} u={u} />
    </svg>
  );
}

const LEGEND: [string, ReactNode][] = [
  ["Crown", <rect key="c" width="14" height="14" rx="3" fill="#D9B54A" />],
  ["Root canal", <path key="d" d="M7,1 V13" stroke="#C0392B" strokeWidth="3" />],
  ["Planned", <rect key="e" x="1" y="1" width="12" height="12" rx="3" fill="#E8F1FB" stroke="#2867B2" strokeDasharray="3 2" />],
  ["Missing", <rect key="f" width="14" height="14" rx="3" fill="#EDE7DA" opacity="0.5" />],
];

/* ---------- Patient record, Dental chart & plan ---------- */
export function DentalRecordScreen() {
  return (
    <Frame page="Patients" user={DR} label="A patient record in the dental profile of the EVOQ app, redrawn with sample data: the tooth chart with a planned root canal and crown on tooth 19, the insurance card, and the treatment plan in phases with fees and the insurance estimate.">
      <div className="sk-pt">
        <Init name="Elena Rossi" big />
        <div className="sk-ptn">
          <strong>Elena Rossi</strong>
          <span className="dn-flags"><small>P-40104 · 64 yrs</small><i className="dn-alert">Medical: Takes metformin (diabetes). Morning appointments preferred.</i><i>Hygiene recall</i></span>
        </div>
        <div className="sk-ptk"><span>Next appointment<b>Today, 11:15 AM</b></span><span>Last visit<b>Sep 7, Exam</b></span></div>
      </div>
      <div className="dn-rec">
        <div className="dn-stack">
          <section className="sk-panel dn-chart" aria-label="Tooth chart">
            <div className="dn-chead"><h4>Tooth chart</h4><ul className="dn-leg" aria-hidden="true">{LEGEND.map(([l, g]) => <li key={l}><svg width="14" height="14" viewBox="0 0 14 14">{g}</svg>{l}</li>)}</ul></div>
            <Arch />
          </section>
          <section className="sk-panel dn-close" aria-label="Tooth 19">
            <div className="dn-tooth"><ToothClose /><div><b>Tooth 19</b><small>First molar, lower left</small></div></div>
            <ul className="dn-ent">
              <li><span>Cavity (caries)</span><Pill tone="over">Present</Pill><small>Deep, reaching the nerve</small></li>
              <li><span>Root canal</span><Pill tone="visit">Planned</Pill><Pill tone="arr">Accepted</Pill></li>
              <li><span>Crown</span><Pill tone="visit">Planned</Pill><Pill tone="new">Proposed</Pill></li>
            </ul>
          </section>
          <section className="sk-panel dn-ins" aria-label="Insurance">
            <h4>Insurance</h4>
            <dl>
              <div><dt>Carrier and plan</dt><dd>Harbor Mutual · Senior Dental</dd></div>
              <div><dt>Member ID</dt><dd>HM-210095</dd></div>
              <div><dt>Pays for</dt><dd>Preventive 100% · Basic 80% · Major 50%</dd></div>
              <div><dt>Yearly maximum</dt><dd>$1,500.00 · used $1,100.00 · $400.00 left</dd></div>
            </dl>
          </section>
        </div>
        <section className="sk-panel dn-plan" aria-label="Treatment plan">
          <div className="dn-ph"><h4>Treatment plan</h4><em className="sk-act">Book treatment</em></div>
          <div className="dn-phase"><b>Phase 1: urgent and pain</b></div>
          <div className="dn-item">
            <span><b>#19 First molar</b><small>Root canal</small></span>
            <span className="dn-fee"><b>$980.00</b><Pill tone="arr">Accepted</Pill></span>
            <small className="dn-est">Insurance estimate $400.00 · Patient pays $580.00</small>
          </div>
          <div className="dn-phase"><b>Phase 2: restorative</b><em className="sk-act">Accept phase</em></div>
          <div className="dn-item">
            <span><b>#19 First molar</b><small>Crown</small></span>
            <span className="dn-fee"><b>$1,250.00</b><Pill tone="new">Proposed</Pill></span>
            <small className="dn-est">Insurance estimate $0.00 (yearly maximum reached) · Patient pays $1,250.00</small>
          </div>
          <dl className="dn-sum">
            <div><dt>Total fees</dt><dd>$2,230.00</dd></div>
            <div><dt>Insurance estimate</dt><dd>$400.00</dd></div>
            <div><dt>Patient pays</dt><dd>$1,830.00</dd></div>
          </dl>
        </section>
      </div>
    </Frame>
  );
}

/* ---------- Today ---------- */
const DAY: { t: string; n: string; s: string; st: string; tone: Tone }[] = [
  { t: "8:30", n: "Maya Alvarez", s: "Hygiene cleaning · Dana W. · Hygiene room 1", st: "Completed", tone: "sch" },
  { t: "9:15", n: "Daniel Brooks", s: "Recall exam · Dr. Marsh · Operatory 1", st: "Completed", tone: "sch" },
  { t: "10:00", n: "Priya Nair", s: "Crown · Dr. Marsh · Operatory 1", st: "Arrived", tone: "arr" },
  { t: "10:30", n: "Marcus Hill", s: "Filling (composite) · Dr. Khatri · Operatory 2", st: "Waiting 8 min", tone: "wait" },
  { t: "11:15", n: "Elena Rossi", s: "Root canal · Dr. Khatri · Operatory 2", st: "Confirmed", tone: "visit" },
  { t: "1:30", n: "Tom Sutherland", s: "Hygiene cleaning · Dana W.", st: "Scheduled", tone: "sch" },
];
const NEEDS = ["1 follow-up overdue", "1 low stock alert, Zirconia crown blank, 3 pcs remaining", "2 patients with an outstanding balance", "4 schedule gaps of 45 minutes or more"];

export function DentalTodayScreen() {
  return (
    <Frame page="Today" user={DR} label="The Today screen of the dental profile of the EVOQ app, redrawn with sample data: six appointments across operatories and the hygiene room, four arrived, one waiting, and what needs attention.">
      <div className="sk-head">
        <div><strong>Good morning, Dr. Marsh</strong><small>Patients are arriving and being seen on time.</small></div>
        <div className="sk-chips"><span><b>6</b>Appointments</span><span><b>4</b>Arrived</span><span><b>1</b>Waiting</span><span><b>0</b>In progress</span></div>
      </div>
      <div className="sk-two">
        <section aria-label="Today's schedule">
          <h4>Today&apos;s schedule</h4>
          <ul className="dn-rows">
            {DAY.map((r) => (
              <li key={r.n}>
                <time>{r.t}</time><Init name={r.n} />
                <span className="sk-who"><b>{r.n}</b><small>{r.s}</small></span>
                <Pill tone={r.tone}>{r.st}</Pill>
              </li>
            ))}
          </ul>
        </section>
        <section aria-label="Needs attention" className="sk-att">
          <h4>Needs attention <span>{NEEDS.length}</span></h4>
          <ul>{NEEDS.map((a) => <li key={a}>{a}</li>)}</ul>
        </section>
      </div>
    </Frame>
  );
}

/* ---------- Calendar, Day view by provider (operatories and the hygiene room) ---------- */
type Appt = { t: number; d: number; n: string; s: string; st: string; tone: Tone; dashed?: boolean };
const CSTART = 8, CH = 62, CHOURS = 4.5;
const CAL: { p: string; role: string; off?: [number, number]; items: Appt[] }[] = [
  { p: "Dr. Marsh", role: "General dentistry", items: [
    { t: 9.25, d: 0.75, n: "Daniel Brooks", s: "Recall exam", st: "Completed", tone: "sch" },
    { t: 10, d: 1.25, n: "Priya Nair", s: "Crown", st: "Arrived", tone: "arr" },
  ] },
  { p: "Dr. Khatri", role: "Restorative dentistry and endodontics", off: [8, 10], items: [
    { t: 10.5, d: 0.75, n: "Marcus Hill", s: "Filling (composite)", st: "Waiting", tone: "wait" },
    { t: 11.25, d: 1.25, n: "Elena Rossi", s: "Root canal", st: "Confirmed", tone: "visit", dashed: true },
  ] },
  { p: "Dana W.", role: "Dental hygiene", items: [
    { t: 8.5, d: 1, n: "Maya Alvarez", s: "Hygiene cleaning", st: "Completed", tone: "sch" },
  ] },
];
const clock = (t: number) => { const h = Math.floor(t), m = Math.round((t - h) * 60); return `${h > 12 ? h - 12 : h}:${String(m).padStart(2, "0")}`; };

export function DentalCalendarScreen() {
  return (
    <Frame page="Calendar" user={DR} label="The Calendar screen of the dental profile of the EVOQ app in its Day view by provider, redrawn with sample data: two dentists and a hygienist, their appointments, and four schedule gaps found by the EVI.">
      <Head title="Calendar" sub="Wednesday, October 7, 2026" />
      <div className="sk-calbar" aria-hidden="true">
        <div className="sk-seg"><span className="on">Day</span><span>Week</span><span>Month</span></div>
        <span className="sk-agent">EVI found 4 schedule gaps today</span>
      </div>
      <div className="sk-cal dn-cal" aria-hidden="true" style={{ ["--h" as string]: `${CH}px` } as CSSProperties}>
        <div className="sk-cal-hours">{[8, 9, 10, 11, 12].map((h) => <i key={h} style={{ top: (h - CSTART) * CH }}>{h === 12 ? "12 PM" : `${h} AM`}</i>)}</div>
        {CAL.map((c) => (
          <div key={c.p} className="sk-cal-col">
            <p><b>{c.p}</b><small>{c.role}</small></p>
            <div className="dn-grid" style={{ height: CHOURS * CH }}>
              {c.off ? <span className="dn-off" style={{ top: 0, height: (c.off[1] - c.off[0]) * CH }} /> : null}
              {c.items.map((a) => (
                <span key={a.n} className={`sk-appt ${a.tone}${a.dashed ? " dash" : ""}`} style={{ top: (a.t - CSTART) * CH + 1, height: a.d * CH - 3 }}>
                  <b>{a.n}</b><small>{a.s}</small>
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="sk-calist">
        {CAL.map((c) => (
          <section key={c.p}>
            <h4>{c.p}<small>{c.role}</small></h4>
            <ul className="dn-rows nm">
              {c.items.map((a) => (
                <li key={a.n}><time>{clock(a.t)}</time><span className="sk-who"><b>{a.n}</b><small>{a.s}</small></span><Pill tone={a.tone}>{a.st}</Pill></li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </Frame>
  );
}

/* ---------- Treatment plans worklist ---------- */
const PLANS: [string, string, [string, Tone][], string, string, string, string][] = [
  ["Elena Rossi", "2", [["1 Proposed", "new"], ["1 Accepted", "arr"]], "$2,230.00", "$400.00", "$1,830.00", "Sep 7"],
  ["Daniel Brooks", "3", [["2 Proposed", "new"], ["1 Accepted", "arr"]], "$1,545.00", "$720.00", "$825.00", "Oct 7"],
  ["Priya Nair", "1", [["1 Scheduled", "visit"]], "$1,250.00", "$560.00", "$690.00", "Sep 7"],
  ["Lila Tran", "2", [["2 Proposed", "new"]], "$295.00", "$247.00", "$48.00", "Oct 7"],
  ["Marcus Hill", "1", [["1 Scheduled", "visit"]], "$240.00", "$0.00", "$240.00", "Sep 7"],
];

export function DentalPlansScreen() {
  return (
    <Frame page="Treatment plans" user={DR} label="The Treatment plans screen of the dental profile of the EVOQ app, redrawn with sample data: five patients with planned treatment worth $5,560.00 in fees, with each plan's decisions, insurance estimate and what the patient pays.">
      <Head title="Treatment plans" />
      <div className="sk-banner"><span>5 patients with planned treatment</span><b>$5,560.00 in planned fees</b></div>
      <div className="dn-tabs" aria-hidden="true">{["Needs a decision", "All plans"].map((t, i) => <span key={t} className={i === 1 ? "on" : ""}>{t}</span>)}</div>
      <Table
        cols={[{ h: "Patient", cls: "p1" }, { h: "Procedures", cls: "lo" }, { h: "Decisions", cls: "d" }, { h: "Total fees", cls: "r mid" }, { h: "Insurance estimate", cls: "r lo" }, { h: "Patient pays", cls: "r pay" }, { h: "Planned since", cls: "r lo" }]}
        wide="minmax(0,1.2fr) 84px minmax(0,1.5fr) 88px 112px 92px 100px"
        mid="minmax(0,1.2fr) minmax(0,1.5fr) 84px 84px"
        narrow="minmax(0,1fr) auto"
        rows={PLANS.map(([n, c, ds, tf, ie, pp, since]) => [
          <Who key="a" name={n} />, <span key="b">{c}</span>,
          <span key="c" className="dn-pills">{ds.map(([l, tn]) => <Pill key={l} tone={tn}>{l}</Pill>)}</span>,
          <b key="d">{tf}</b>, <span key="e">{ie}</span>, <b key="f">{pp}</b>, <span key="g">{since}</span>,
        ])}
      />
    </Frame>
  );
}

/* ---------- Insurance claims ---------- */
const CLAIMS: [string, string, string, string, string, string, string, [string, Tone], string?, string[]?][] = [
  ["CL-1", "Aug 10", "Priya Nair", "Northwind Dental", "#5 Filling (composite) (O)", "$240.00", "$192.00", ["Paid", "arr"], undefined, undefined],
  ["CL-2", "Oct 3", "Priya Sutherland", "Northwind Dental", "#13 Filling (composite) (MO)", "$240.00", "$192.00", ["Submitted", "new"], undefined, ["Record payment", "Mark rejected"]],
  ["CL-3", "Sep 29", "Victor Kim", "Northwind Dental", "#30 Crown", "$1,250.00", "$625.00", ["Rejected", "over"], "The carrier asked for an X-ray with the claim.", ["Resubmit"]],
];
const CLAIM_STATS: [string, string, string, string?][] = [
  ["Waiting for the carrier", "$192.00", "#E3ECFA"], ["Paid", "$192.00", "#DDF5F0"], ["Rejected", "$1,250.00", "#FCE6E3", "Needs a resubmission"], ["Claimed in total", "$1,730.00", "#DDF3F7"],
];

export function DentalClaimsScreen() {
  return (
    <Frame page="Insurance claims" user={DR} label="The Insurance claims screen of the dental profile of the EVOQ app, redrawn with sample data: $192.00 waiting for the carrier, $192.00 paid, $1,250.00 rejected and needing a resubmission, and the claims with their status and next action.">
      <Head title="Insurance claims" />
      <div className="dn-stat">
        {CLAIM_STATS.map(([l, v, bg, note]) => <div key={l} style={{ background: bg }}><span>{l}</span><b>{v}</b>{note ? <small>{note}</small> : null}</div>)}
      </div>
      <div className="dn-seg" aria-hidden="true">{["All", "Draft", "Submitted", "Paid", "Partially paid", "Rejected"].map((t, i) => <span key={t} className={i === 0 ? "on" : ""}>{t}</span>)}</div>
      <Table
        cols={[{ h: "Claim", cls: "p1" }, { h: "Patient", cls: "p2" }, { h: "Treatment", cls: "t" }, { h: "Claimed", cls: "r amt" }, { h: "Expected", cls: "r lo" }, { h: "Status", cls: "s" }, { h: "Actions", cls: "r lo" }]}
        wide="64px minmax(0,1.2fr) minmax(0,1.4fr) 84px 84px minmax(0,1.3fr) 118px"
        mid="64px minmax(0,1.1fr) minmax(0,1.3fr) 84px minmax(0,1fr)"
        narrow="minmax(0,1fr) auto"
        rows={CLAIMS.map(([id, date, pt, carrier, tx, cl, ex, st, why, acts]) => [
          <Cell key="a" main={id} sub={date} />,
          <Cell key="b" main={pt} sub={carrier} />,
          <span key="c">{tx}</span>,
          <b key="d">{cl}</b>,
          <span key="e">{ex}</span>,
          <span key="f" className="dn-stat1"><Pill tone={st[1]}>{st[0]}</Pill>{why ? <small className="od">{why}</small> : null}</span>,
          <span key="g" className="dn-acts">{acts?.map((a) => <em key={a} className="sk-act">{a}</em>)}</span>,
        ])}
      />
    </Frame>
  );
}

/* ---------- Lab cases ---------- */
const LAB: [string, string, string, string, string, string, string, string, [string, Tone], boolean?][] = [
  ["Nora Foster", "Denture", "Partial lower denture. Lab was called.", "Pacific Prosthetics", "Sep 20", "Oct 4", "Sent", "", ["Sent", "visit"], true],
  ["Priya Nair", "Crown · tooth 12 · shade A2", "Zirconia. Seat today.", "Harbor Dental Lab", "Sep 26", "Oct 6", "Received", "", ["Received", "arr"]],
  ["Tom Sutherland", "Night guard", "Hard acrylic, upper arch.", "Harbor Dental Lab", "Oct 4", "Oct 12", "In progress", "", ["In progress", "wait"]],
  ["Elena Rossi", "Crown · tooth 19 · shade A3", "Send after the root canal.", "Harbor Dental Lab", "Oct 19", "Oct 27", "Designing", "", ["Designing", "new"]],
];

export function DentalLabScreen() {
  return (
    <Frame page="Lab cases" user={DR} label="The Lab cases screen of the dental profile of the EVOQ app, redrawn with sample data: four open lab cases, one overdue, with the work, the lab, the dates sent and due, and the status.">
      <div className="sk-head">
        <div><strong>Lab cases</strong><small>4 open · 1 overdue</small></div>
        <em className="sk-act primary">New lab case</em>
      </div>
      <div className="dn-tabs" aria-hidden="true">{["Open", "Overdue (1)", "All"].map((t, i) => <span key={t} className={i === 0 ? "on" : ""}>{t}</span>)}</div>
      <Table
        cols={[{ h: "Patient", cls: "p1" }, { h: "Work", cls: "w" }, { h: "Lab", cls: "lo" }, { h: "Sent", cls: "lo" }, { h: "Due", cls: "dd" }, { h: "Status", cls: "s" }]}
        wide="minmax(0,1.1fr) minmax(0,1.8fr) minmax(0,1.2fr) 64px 84px 104px"
        mid="minmax(0,1fr) minmax(0,1.5fr) 80px 104px"
        narrow="minmax(0,1fr) auto"
        rows={LAB.map(([n, w, note, lab, sent, due, , , st, od]) => [
          <Who key="a" name={n} />, <Cell key="b" main={w} sub={note} />, <span key="c">{lab}</span>, <span key="d">{sent}</span>,
          <Cell key="e" main={due} sub={od ? "Overdue" : undefined} tone={od ? "od" : undefined} />, <Pill key="f" tone={st[1]}>{st[0]}</Pill>,
        ])}
      />
    </Frame>
  );
}

/* ---------- Recall & follow-ups (the Upcoming tab) ---------- */
const RECALL: [string, string, string, string, string, string, string][] = [
  ["Priya Nair", "Sep 25, 2026, Restorative procedure", "Post-treatment", "Check the temporary crown and seat the final one.", "Oct 8, 2026", "Dr. Marsh", "Upcoming"],
  ["Daniel Brooks", "Oct 7, 2026, Exam", "Treatment continuation", "Book the filling on tooth 14 and review the crown estimate.", "Oct 9, 2026", "Dr. Marsh", "Upcoming"],
  ["Elena Rossi", "Sep 7, 2026, Exam", "Treatment continuation", "Crown on tooth 19 after the root canal.", "Oct 21, 2026", "Dr. Khatri", "Upcoming"],
  ["Maya Alvarez", "Oct 7, 2026, Hygiene", "Recall", "Hygiene recall in six months.", "Mar 31, 2027", "Dana W.", "Upcoming"],
];

export function DentalRecallScreen() {
  return (
    <Frame page="Recall & follow-ups" user={DR} label="The Recall and follow-ups screen of the dental profile of the EVOQ app, redrawn with sample data: one due today, one overdue, four upcoming, and the upcoming follow-ups with their type, reason, due date and owner.">
      <Head title="Recall & follow-ups" chips={[["1", "Due today"], ["1", "Overdue"], ["4", "Upcoming"], ["0", "Completed"]]} />
      <div className="sk-banner" aria-hidden="true"><span>EVI found 3 patients needing attention.</span><b>Review follow-ups</b></div>
      <div className="dn-tabs" aria-hidden="true">{["Due today 1", "Overdue 1", "Upcoming 4", "Completed 0"].map((t, i) => <span key={t} className={i === 2 ? "on" : ""}>{t}</span>)}</div>
      <Table
        cols={[{ h: "Patient", cls: "p1" }, { h: "Type and reason", cls: "w" }, { h: "Due date", cls: "mid" }, { h: "Assigned to", cls: "lo" }, { h: "Status", cls: "s" }]}
        wide="minmax(0,1.15fr) minmax(0,2.1fr) 96px 88px 92px"
        mid="minmax(0,1fr) minmax(0,1.9fr) 92px 90px"
        narrow="minmax(0,1fr) auto"
        rows={RECALL.map(([n, src, ty, why, due, who, st]) => [
          <Who key="a" name={n} sub={src} />, <Cell key="b" main={ty} sub={why} />, <span key="c">{due}</span>, <span key="d">{who}</span>, <Pill key="e" tone="sch">{st}</Pill>,
        ])}
      />
    </Frame>
  );
}

/* ---------- Billing ---------- */
const INVOICES: [string, string, string, string, string, string, string, [string, Tone]][] = [
  ["INV-2001", "Maya Alvarez", "P-40100 · visit V-8001", "Oct 7, 2026", "$130.00", "$130.00 paid", "—", ["Paid", "arr"]],
  ["INV-2002", "Daniel Brooks", "P-40101 · visit V-8002", "Oct 7, 2026", "$155.00", "$0.00 paid", "$155.00", ["Issued", "wait"]],
  ["INV-2003", "Priya Nair", "P-40102 · visit V-8003", "Sep 25, 2026", "$1,250.00", "$625.00 paid", "$625.00", ["Partially paid", "wait"]],
  ["INV-2004", "Marcus Hill", "P-40103 · visit V-8004", "Sep 16, 2026", "$185.00", "$185.00 paid", "—", ["Paid", "arr"]],
  ["INV-2005", "Elena Rossi", "P-40104 · visit V-8005", "Sep 7, 2026", "$150.00", "$150.00 paid", "—", ["Paid", "arr"]],
];

export function DentalBillingScreen() {
  return (
    <Frame page="Billing" user={DR} label="The Billing screen of the dental profile of the EVOQ app, redrawn with sample data: five invoices across patients, $780.00 outstanding on two of them, with the total, the amount paid, the balance and the status.">
      <Head title="Billing" sub="Invoices and balances across patients" />
      <div className="dn-bill">
        <span><small>Invoices</small><b>5</b></span>
        <span><small>Outstanding</small><b>$780.00</b><small>2 invoices with a balance</small></span>
        <span className="dn-seg" aria-hidden="true"><span className="on">Any status</span><span>Draft</span><span>Issued</span><span>Partially paid</span><span>Paid</span></span>
      </div>
      <Table
        cols={[{ h: "Invoice", cls: "p1" }, { h: "Patient", cls: "p2" }, { h: "Issued", cls: "lo" }, { h: "Total", cls: "r amt" }, { h: "Balance", cls: "r mid" }, { h: "Status", cls: "s" }]}
        wide="82px minmax(0,1.5fr) 104px 112px 84px 110px"
        mid="82px minmax(0,1.4fr) 104px 84px 110px"
        narrow="minmax(0,1fr) auto"
        rows={INVOICES.map(([id, n, sub, issued, tot, paid, bal, st]) => [
          <b key="a">{id}</b>, <Who key="b" name={n} sub={sub} ini={false} />, <span key="c">{issued}</span>,
          <Cell key="d" main={tot} sub={paid} />, <b key="e">{bal}</b>, <Pill key="f" tone={st[1]}>{st[0]}</Pill>,
        ])}
      />
    </Frame>
  );
}

/* ---------- Online booking ---------- */
const DENTAL_SERVICES: [string, string][] = [
  ["New patient exam and X-rays", "2 providers"], ["Recall exam", "2 providers"], ["Hygiene cleaning", "1 provider"], ["Bitewing X-rays", "3 providers"],
  ["Filling (composite)", "2 providers"], ["Crown", "2 providers"], ["Root canal", "1 provider"], ["Extraction", "2 providers"],
  ["Teeth whitening", "2 providers"], ["Aligner consultation", "1 provider"], ["Emergency visit", "2 providers"],
];

export function ServicesBookingScreen({ services, user, label }: { services: [string, string][]; user: string; label: string }) {
  return (
    <Frame page="Online booking" user={user} label={label}>
      <Head title="Online Bookings" sub="Let people book themselves, and see what they booked" />
      <div className="sk-two">
        <section className="sk-panel" aria-label="Services people can book">
          <h4>Services people can book</h4>
          <ul className="sk-svc dn-svc">{services.map(([n, p]) => <li key={n}><span>{n}</span><small>{p}</small><i aria-hidden="true" /></li>)}</ul>
        </section>
        <div className="sk-stack">
          <section className="sk-panel" aria-label="Booking rules">
            <h4>Booking rules</h4>
            <div className="sk-rules"><span>Accept online bookings<i className="sk-sw on" aria-hidden="true" /></span><span>Notice needed<b>0 hours</b></span><span>Book up to<b>No limit</b></span></div>
            <p className="sk-sub">Offered times follow working hours, provider days and time off, buffers between visits and closed dates.</p>
          </section>
          <section className="sk-panel" aria-label="Add to your website">
            <h4>Add to your website</h4>
            <p className="sk-sub">Paste this where the booking form should appear.</p>
            <pre className="sk-code">{`<iframe id="evoq-booking"\n  src="https://your-site.example/book?embed=1"\n  title="Book an appointment"\n  style="width:100%;min-height:640px;border:0"\n  loading="lazy"></iframe>`}</pre>
          </section>
        </div>
      </div>
    </Frame>
  );
}

export const DentalBookingScreen = () => (
  <ServicesBookingScreen services={DENTAL_SERVICES} user={DR} label="The Online booking screen of the dental profile of the EVOQ app, redrawn with sample data: the dental services patients can book with the number of providers for each, the booking rules, and the snippet that puts the page on a website." />
);

/* ---------- styles ---------- */
export const dentalCss = `
  .dn-ini{width:30px;height:30px;border-radius:50%;background:#E3ECF8;color:#1F62B3;font-style:normal;font-size:11.5px;font-weight:700;display:grid;place-items:center;flex:none;letter-spacing:.02em}
  .dn-ini.l{width:52px;height:52px;font-size:16px}
  .dn-rows{list-style:none;margin:0;padding:0;border:1px solid ${T.line};border-radius:14px;overflow:hidden}
  .dn-rows li{display:flex;align-items:center;gap:12px;padding:10px 14px;background:#fff}
  .dn-rows li+li{border-top:1px solid ${T.line}}
  .dn-rows time{flex:none;width:44px;font-size:13px;font-weight:600;color:${T.soft};font-variant-numeric:tabular-nums}
  .dn-tabs{display:flex;gap:4px;overflow-x:auto;scrollbar-width:none;border-bottom:1px solid ${T.line}}
  .dn-tabs::-webkit-scrollbar{display:none}
  .dn-tabs span{flex:none;padding:9px 14px;font-size:13px;font-weight:600;color:${T.soft}}
  .dn-tabs .on{color:${T.blue};box-shadow:inset 0 -2.5px 0 ${T.blue}}
  .dn-seg{display:inline-flex;flex-wrap:wrap;gap:2px;padding:3px;border-radius:12px;background:#F1F5F7;font-size:12.5px;font-weight:700;color:${T.soft};justify-self:start}
  .dn-seg span{padding:6px 12px;border-radius:9px}.dn-seg .on{background:#fff;color:${T.blue};box-shadow:0 1px 3px rgba(16,42,67,.15)}

  .dn-flags{display:flex;flex-wrap:wrap;align-items:center;gap:6px 8px;margin-top:2px}
  .dn-flags small{margin-right:2px}
  .dn-flags i{font-style:normal;padding:4px 10px;border-radius:999px;background:#F1F5F7;font-size:12px;font-weight:700;color:${T.slate}}
  .dn-flags .dn-alert{background:#FFF1CC;color:#7A5200;font-weight:600}
  .dn-rec{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,.9fr);gap:14px;align-items:start}
  .dn-stack{display:grid;gap:14px;min-width:0}
  .dn-chart{padding:12px 16px 10px}
  .dn-chead{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:4px 14px;margin-bottom:4px}
  .dn-chead h4{margin:0}
  .dn-arch{display:block;width:100%;max-width:560px;height:auto;margin:0 auto}
  .dn-num{font:600 17.5px var(--font-sans),system-ui,sans-serif;fill:#5B6675}
  .dn-leg{list-style:none;margin:0;padding:0;display:flex;flex-wrap:wrap;gap:4px 14px;font-size:12px;color:${T.soft}}
  .dn-leg li{display:flex;align-items:center;gap:5px}
  .dn-close{display:none}
  .dn-tooth{display:flex;align-items:center;gap:14px}
  .dn-tooth b{display:block;font-size:14px}.dn-tooth small{font-size:12.5px;color:${T.soft}}
  .dn-one{width:64px;height:110px;flex:none;border-radius:10px;background:#F4F7FA}
  .dn-ent{list-style:none;margin:12px 0 0;padding:0;display:grid;gap:8px}
  .dn-ent li{display:flex;flex-wrap:wrap;align-items:center;gap:6px 8px;font-size:13px;font-weight:600}
  .dn-ent small{flex-basis:100%;font-size:12.5px;font-weight:500;color:${T.soft}}
  .dn-ins{padding:12px 16px}.dn-ins h4{margin-bottom:8px}
  .dn-ins dl{margin:0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px 16px}
  .dn-ins dt,.dn-sum dt{font-size:12px;color:${T.soft}}
  .dn-ins dd{margin:1px 0 0;font-size:12.5px;font-weight:600;line-height:1.35}
  .dn-plan{padding:12px 16px 14px;container:dnp / inline-size}
  .dn-ph{display:flex;align-items:center;justify-content:space-between;gap:10px}.dn-ph h4{margin:0}
  .dn-plan .sk-sub{margin:4px 0 8px}
  .dn-phase{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:10px;padding-bottom:6px;border-bottom:1px solid ${T.line};font-size:12.5px;color:${T.soft}}
  .dn-phase b{font-size:12.5px;text-transform:none;color:${T.slate}}
  .dn-item{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:2px 10px;align-items:center;padding:9px 0 2px}
  .dn-item>span:first-child{display:grid}.dn-item b{font-size:13.5px}.dn-item small{font-size:12.5px;color:${T.soft}}
  .dn-fee{display:flex;align-items:center;gap:8px}.dn-fee b{font-size:13.5px}
  .dn-est{grid-column:1 / -1;line-height:1.4}
  .dn-sum{margin:12px 0 0;padding:10px 12px;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;border-radius:12px;background:#F4F8FB}
  .dn-sum div{display:grid;gap:2px}.dn-sum dd{margin:0;font-size:14px;font-weight:700;color:${T.navy}}
  .dn-note{margin:8px 0 0 !important}

  .dn-cal .sk-cal-col{min-width:0}
  .dn-cal .sk-cal-col p small{overflow:hidden;text-overflow:ellipsis}
  .dn-grid{position:relative;border-radius:10px;background:repeating-linear-gradient(#fff 0,#fff calc(var(--h) - 1px),#EDF1F4 calc(var(--h) - 1px),#EDF1F4 var(--h))}
  .dn-off{position:absolute;left:0;right:0;background:repeating-linear-gradient(135deg,#F6F8FA,#F6F8FA 6px,#EDF1F4 6px,#EDF1F4 12px);border-radius:10px 10px 0 0}

  .dn-tbl{border:1px solid ${T.line};border-radius:14px;overflow:hidden;background:#fff}
  .dn-t{list-style:none;margin:0;padding:0}
  .dn-th,.dn-tr{display:grid;grid-template-columns:var(--cols);gap:12px;align-items:center}
  .dn-th{padding:10px 16px;background:#F7FAFB;border-bottom:1px solid ${T.line};font-size:11.5px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:${T.soft}}
  .dn-tr{padding:9px 16px;font-size:13px;color:${T.slate}}
  .dn-tr+.dn-tr{border-top:1px solid ${T.line}}
  .dn-tbl .r{text-align:right}
  .dn-tbl b{font-weight:700;color:${T.navy}}
  .dn-who{display:flex;align-items:center;gap:10px;min-width:0}.dn-who>span{display:grid;min-width:0}
  .dn-who b{font-size:13.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.dn-who small,.dn-cell small{font-size:12px;color:${T.soft};line-height:1.35}
  .dn-who small{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .dn-cell{display:grid;min-width:0}.dn-cell b{font-size:13px}
  .dn-cell .od{color:#B23A0E}
  .dn-pills{display:flex;flex-wrap:wrap;gap:6px}
  .dn-stat1{display:grid;gap:4px;justify-items:start}.dn-stat1 .od{font-size:12px;line-height:1.35;color:#B23A0E}
  .dn-acts{display:grid;gap:6px;justify-items:end}
  .dn-stat{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px}
  .dn-stat div{display:grid;gap:3px;padding:12px 14px;border-radius:14px;box-shadow:inset 0 0 0 1px rgba(16,42,67,.06)}
  .dn-stat span{font-size:12.5px;font-weight:600;color:${T.slate}}
  .dn-stat b{font-family:var(--font-display),system-ui,sans-serif;font-size:22px;line-height:1.15;color:${T.navy}}
  .dn-stat small{font-size:12px;color:${T.soft}}
  .dn-bill{display:flex;flex-wrap:wrap;align-items:flex-end;gap:10px 28px}
  .dn-bill>span:not(.dn-seg){display:grid;gap:1px}.dn-bill small{font-size:12px;color:${T.soft}}
  .dn-bill b{font-family:var(--font-display),system-ui,sans-serif;font-size:24px;line-height:1.15;color:${T.navy}}
  .dn-bill .dn-seg{margin-left:auto}
  .dn-svc li{padding:5px 0}

  @container (max-width:760px){
    .dn-th,.dn-tr{grid-template-columns:var(--cols-m,var(--cols))}
    .dn-tbl .lo{display:none}
    .dn-stat{grid-template-columns:repeat(2,minmax(0,1fr))}
    .dn-rec{grid-template-columns:1fr}
    .dn-stack{display:contents}
    .dn-chart{order:1}.dn-plan{order:2}.dn-ins{order:3}
  }
  @container (max-width:600px){
    .dn-chart{display:none}.dn-close{display:block;order:1}
    .dn-ins dl{grid-template-columns:1fr}
  }
  @container dnp (max-width:300px){
    .dn-item{grid-template-columns:minmax(0,1fr)}
    .dn-fee{justify-content:space-between}
    .dn-sum{grid-template-columns:1fr}
    .dn-sum div{grid-template-columns:1fr auto;align-items:baseline}
  }
  @container (max-width:520px){
    .dn-th{display:none}
    .dn-tr{grid-template-columns:var(--cols-s,var(--cols));gap:6px 10px;padding:11px 12px}
    .dn-tbl .mid,.dn-tbl .t,.dn-tbl .w .dn-cell small{display:none}
    .dn-tbl .d,.dn-tbl .s{grid-column:1 / -1}
    .dn-tbl .pay{grid-row:1;grid-column:2}
    .dn-tbl .dd{display:none}
    .dn-tbl .amt{grid-row:1;grid-column:2}
    .dn-tbl .p2{grid-column:1}
    .dn-tbl .r{text-align:right}
    .dn-tbl .w{grid-column:1 / -1}
    .dn-stat{grid-template-columns:1fr 1fr}
    .dn-bill .dn-seg{margin-left:0}
    .dn-rows li{flex-wrap:wrap;gap:6px 10px;padding:10px}
    .dn-rows time{width:38px}
    .dn-rows .sk-who{flex:1 1 calc(100% - 100px)}
    .dn-rows .sk-who small{white-space:normal}
    .dn-rows .sk-pill{margin-left:86px}
    .dn-rows.nm .sk-pill{margin-left:48px}
  }
`;
