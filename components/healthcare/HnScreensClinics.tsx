import type { CSSProperties, ReactNode } from "react";
import { Frame, Pill, type Tone } from "./HnScreens";
import { Cell, Head, Init, ServicesBookingScreen, Table, Who } from "./HnScreensDental";
import { T } from "./hnTheme";

/* Screens for the clinic types that have no profile in the demo app yet (physiotherapy, dermatology, general). They are drawn in code from the
   visit tools and the labels the app already defines for those types (docs: clinical.ts, CLINIC_CONFIG): progress measurements and an exercise
   plan for physiotherapy, photo sets and assessment notes for dermatology, visit notes, forms and consent for general medical. The sample
   names and notes are ours. Patients are shown as initials, the way the app shows them. */

/* ---------- one data shape feeds Today, Calendar, Follow ups and Online booking ---------- */
type Row = { t: string; n: string; s: string; st: string; tone: Tone };
type Appt = { t: number; d: number; n: string; s: string; st: string; tone: Tone; dashed?: boolean };
type Col = { p: string; role: string; items: Appt[] };
type Fup = [name: string, source: string, type: string, reason: string, due: string, who: string];
export type ClinicData = {
  noun: string; doc: string;
  greeting: string; sub: string; chips: [string, string][]; day: Row[]; needs: string[];
  cal: Col[]; gaps: number;
  fchips: [string, string][]; ftabs: string[]; fon: number; fagent: string; fups: Fup[];
  services: [string, string][];
};

const CSTART = 9, CH = 76, CHOURS = 4;
const clock = (t: number) => { const h = Math.floor(t), m = Math.round((t - h) * 60); return `${h > 12 ? h - 12 : h}:${String(m).padStart(2, "0")}`; };
const hourLabel = (h: number) => (h === 12 ? "12 PM" : h > 12 ? `${h - 12} PM` : `${h} AM`);

function ClinicToday({ d }: { d: ClinicData }) {
  return (
    <Frame page="Today" user={d.doc} label={`The Today screen of the EVOQ app for a ${d.noun}, redrawn with sample data: the appointments with their provider and room, who has arrived or is waiting, and what needs attention.`}>
      <div className="sk-head">
        <div><strong>{d.greeting}</strong><small>{d.sub}</small></div>
        <div className="sk-chips">{d.chips.map(([n, l]) => <span key={l}><b>{n}</b>{l}</span>)}</div>
      </div>
      <div className="sk-two">
        <section aria-label="Today's schedule">
          <h4>Today&apos;s schedule</h4>
          <ul className="dn-rows">
            {d.day.map((r) => (
              <li key={r.n}>
                <time>{r.t}</time><Init name={r.n} />
                <span className="sk-who"><b>{r.n}</b><small>{r.s}</small></span>
                <Pill tone={r.tone}>{r.st}</Pill>
              </li>
            ))}
          </ul>
        </section>
        <section aria-label="Needs attention" className="sk-att">
          <h4>Needs attention <span>{d.needs.length}</span></h4>
          <ul>{d.needs.map((a) => <li key={a}>{a}</li>)}</ul>
        </section>
      </div>
    </Frame>
  );
}

function ClinicCalendar({ d }: { d: ClinicData }) {
  const hours = Array.from({ length: CHOURS }, (_, i) => CSTART + i);
  return (
    <Frame page="Calendar" user={d.doc} label={`The Calendar screen of the EVOQ app for a ${d.noun} in its Day view by provider, redrawn with sample data: the providers, their appointments and ${d.gaps} schedule gaps found by the EVI.`}>
      <Head title="Calendar" sub="Wednesday, October 7, 2026" />
      <div className="sk-calbar" aria-hidden="true">
        <div className="sk-seg"><span className="on">Day</span><span>Week</span><span>Month</span></div>
        <span className="sk-agent">EVI found {d.gaps} schedule gaps today</span>
      </div>
      <div className="sk-cal dn-cal" aria-hidden="true" style={{ ["--h" as string]: `${CH}px` } as CSSProperties}>
        <div className="sk-cal-hours">{hours.map((h) => <i key={h} style={{ top: (h - CSTART) * CH }}>{hourLabel(h)}</i>)}</div>
        {d.cal.map((c) => (
          <div key={c.p} className="sk-cal-col">
            <p><b>{c.p}</b><small>{c.role}</small></p>
            <div className="dn-grid" style={{ height: CHOURS * CH }}>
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
        {d.cal.map((c) => (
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

function ClinicFollowUps({ d }: { d: ClinicData }) {
  return (
    <Frame page="Follow-ups" user={d.doc} label={`The Follow-ups screen of the EVOQ app for a ${d.noun}, redrawn with sample data: the follow-ups with their type, reason, due date and owner.`}>
      <Head title="Follow-ups" sub="Patients who need to return or be contacted" chips={d.fchips} />
      <div className="sk-banner" aria-hidden="true"><span>{d.fagent}</span><b>Review follow-ups</b></div>
      <div className="dn-tabs" aria-hidden="true">{d.ftabs.map((t, i) => <span key={t} className={i === d.fon ? "on" : ""}>{t}</span>)}</div>
      <Table
        cols={[{ h: "Patient", cls: "p1" }, { h: "Type and reason", cls: "w" }, { h: "Due date", cls: "mid" }, { h: "Assigned to", cls: "lo" }, { h: "Status", cls: "s" }]}
        wide="minmax(0,1.15fr) minmax(0,2.1fr) 96px 88px 92px"
        mid="minmax(0,1fr) minmax(0,1.9fr) 92px 90px"
        narrow="minmax(0,1fr) auto"
        rows={d.fups.map(([n, src, ty, why, due, who]) => [
          <Who key="a" name={n} sub={src} />, <Cell key="b" main={ty} sub={why} />, <span key="c">{due}</span>, <span key="d">{who}</span>, <Pill key="e" tone="sch">Upcoming</Pill>,
        ])}
      />
    </Frame>
  );
}

/* ---------- the three clinics ---------- */
const PHYSIO: ClinicData = {
  noun: "physiotherapy clinic", doc: "Dr. Mehta",
  greeting: "Good morning, Dr. Mehta", sub: "Daniel Cooper has been waiting 5 minutes.",
  chips: [["16", "Appointments"], ["6", "Arrived"], ["3", "Waiting"], ["1", "In progress"]],
  day: [
    { t: "8:30", n: "Maya Okafor", s: "Session · Dr. Singh · Treatment room 2", st: "Completed", tone: "sch" },
    { t: "9:30", n: "David Wilson", s: "Assessment · Dr. Mehta · Treatment room 1", st: "In visit", tone: "visit" },
    { t: "10:00", n: "Daniel Cooper", s: "Physiotherapy session · Dr. Mehta · Treatment room 1", st: "Waiting 5 min", tone: "wait" },
    { t: "10:45", n: "Henry Larsen", s: "Session · Dr. Mehta · Treatment room 1", st: "Arrived", tone: "arr" },
    { t: "11:30", n: "Nina Frost", s: "Review session · Dr. Mehta · Treatment room 1", st: "Scheduled", tone: "sch" },
    { t: "1:00", n: "Grace Nguyen", s: "Reassessment · Dr. Singh · Treatment room 2", st: "Scheduled", tone: "sch" },
  ],
  needs: ["2 follow-ups overdue", "1 no-show recorded, Priya Menon, 9:45 AM", "1 low stock alert, Resistance bands, 12 remaining"],
  cal: [
    { p: "Dr. Mehta", role: "Physiotherapy", items: [
      { t: 9.5, d: 0.5, n: "David Wilson", s: "Assessment", st: "In visit", tone: "visit" },
      { t: 10, d: 0.5, n: "Daniel Cooper", s: "Physiotherapy session", st: "Waiting", tone: "wait" },
      { t: 10.75, d: 0.5, n: "Henry Larsen", s: "Session", st: "Arrived", tone: "arr" },
      { t: 11.5, d: 0.5, n: "Nina Frost", s: "Review session", st: "Scheduled", tone: "sch", dashed: true },
    ] },
    { p: "Dr. Singh", role: "Sports rehabilitation", items: [
      { t: 9, d: 0.5, n: "Maya Okafor", s: "Session", st: "Completed", tone: "sch" },
      { t: 10.5, d: 0.5, n: "Rahul Verma", s: "Session", st: "Scheduled", tone: "sch", dashed: true },
    ] },
    { p: "Anna R.", role: "Physiotherapy assistant", items: [
      { t: 9.75, d: 0.5, n: "Olivia Bennett", s: "Exercise review", st: "Completed", tone: "sch" },
      { t: 11, d: 0.5, n: "Emily Carter", s: "Exercise review", st: "Scheduled", tone: "sch", dashed: true },
    ] },
  ],
  gaps: 5,
  fchips: [["2", "Due today"], ["1", "Overdue"], ["4", "Upcoming"], ["0", "Completed"]],
  ftabs: ["Due today 2", "Overdue 1", "Upcoming 4", "Completed 0"], fon: 2, fagent: "EVI found 3 patients needing attention.",
  fups: [
    ["David Wilson", "Oct 7, 2026, Assessment", "Treatment continuation", "Measure again after three sessions.", "Oct 21, 2026", "Dr. Mehta"],
    ["Daniel Cooper", "Sep 30, 2026, Session", "Routine review", "Review the home exercise plan.", "Oct 14, 2026", "Dr. Mehta"],
    ["Henry Larsen", "Sep 23, 2026, Session", "Post-treatment", "Check progress two weeks after the last session.", "Oct 16, 2026", "Dr. Mehta"],
    ["Nina Frost", "Aug 26, 2026, Review session", "Recall", "Six week movement review.", "Nov 18, 2026", "Dr. Singh"],
  ],
  services: [["Assessment", "2 providers"], ["Physiotherapy session", "3 providers"], ["Review session", "2 providers"], ["Reassessment", "2 providers"], ["Sports injury assessment", "1 provider"], ["Exercise review", "1 provider"]],
};

const DERM: ClinicData = {
  noun: "dermatology clinic", doc: "Dr. Rao",
  greeting: "Good morning, Dr. Rao", sub: "Michael Thomas has been waiting 5 minutes.",
  chips: [["10", "Appointments"], ["4", "Arrived"], ["2", "Waiting"], ["1", "In progress"]],
  day: [
    { t: "9:00", n: "Grace Nguyen", s: "Skin consultation · Dr. Rao · Consulting room 1", st: "Completed", tone: "sch" },
    { t: "9:30", n: "Olivia Bennett", s: "Mole check · Dr. Bose · Consulting room 2", st: "Completed", tone: "sch" },
    { t: "10:00", n: "Marcus Lee", s: "Skin consultation · Dr. Bose · Consulting room 2", st: "Scheduled", tone: "sch" },
    { t: "10:15", n: "Michael Thomas", s: "Skin check · Dr. Rao · Consulting room 1", st: "Waiting 5 min", tone: "wait" },
    { t: "10:45", n: "Priya Menon", s: "Treatment review · Dr. Rao · Consulting room 1", st: "Arrived", tone: "arr" },
    { t: "11:30", n: "Anita Shah", s: "Review visit · Dr. Bose · Consulting room 2", st: "Scheduled", tone: "sch" },
  ],
  needs: ["1 follow-up overdue", "2 review visits due this week", "1 low stock alert, Sunscreen samples, 20 remaining"],
  cal: [
    { p: "Dr. Rao", role: "Dermatology", items: [
      { t: 9, d: 0.5, n: "Grace Nguyen", s: "Skin consultation", st: "Completed", tone: "sch" },
      { t: 10.25, d: 0.5, n: "Michael Thomas", s: "Skin check", st: "Waiting", tone: "wait" },
      { t: 10.75, d: 0.5, n: "Priya Menon", s: "Treatment review", st: "Arrived", tone: "arr" },
    ] },
    { p: "Dr. Bose", role: "Dermatology", items: [
      { t: 9.5, d: 0.5, n: "Olivia Bennett", s: "Mole check", st: "Completed", tone: "sch" },
      { t: 10, d: 0.5, n: "Marcus Lee", s: "Skin consultation", st: "Scheduled", tone: "sch", dashed: true },
      { t: 11.5, d: 0.5, n: "Anita Shah", s: "Review visit", st: "Scheduled", tone: "sch", dashed: true },
    ] },
    { p: "Kim L.", role: "Skin therapy", items: [
      { t: 10, d: 0.5, n: "Emily Carter", s: "Treatment review", st: "Arrived", tone: "arr" },
      { t: 11, d: 0.5, n: "Daniel Cooper", s: "Treatment review", st: "Scheduled", tone: "sch", dashed: true },
    ] },
  ],
  gaps: 4,
  fchips: [["1", "Due today"], ["1", "Overdue"], ["4", "Upcoming"], ["0", "Completed"]],
  ftabs: ["Due today 1", "Overdue 1", "Upcoming 4", "Completed 0"], fon: 2, fagent: "EVI found 3 patients needing attention.",
  fups: [
    ["Grace Nguyen", "Oct 7, 2026, Skin consultation", "Routine review", "Review the patch test result.", "Oct 12, 2026", "Dr. Rao"],
    ["Priya Menon", "Oct 7, 2026, Treatment review", "Post-treatment", "Check the treated area and compare the photos.", "Oct 14, 2026", "Dr. Rao"],
    ["Anita Shah", "Apr 8, 2026, Review visit", "Routine review", "Six month skin check.", "Oct 20, 2026", "Dr. Bose"],
    ["Marcus Lee", "Oct 7, 2026, Skin consultation", "Treatment continuation", "Start the second treatment of the course.", "Oct 28, 2026", "Dr. Rao"],
  ],
  services: [["Skin consultation", "2 providers"], ["Skin check", "2 providers"], ["Mole check", "1 provider"], ["Patch test", "1 provider"], ["Review visit", "2 providers"], ["Treatment review", "3 providers"]],
};

const GENERAL: ClinicData = {
  noun: "general clinic", doc: "Dr. Patel",
  greeting: "Good morning, Dr. Patel", sub: "Sarah Johnson has been waiting 12 minutes.",
  chips: [["18", "Appointments"], ["7", "Arrived"], ["3", "Waiting"], ["1", "In progress"]],
  day: [
    { t: "9:30", n: "Emily Carter", s: "Vaccination · Nurse Ellis · Room 3", st: "Completed", tone: "sch" },
    { t: "10:00", n: "Sarah Johnson", s: "Consultation · Dr. Patel · Room 1", st: "Waiting 12 min", tone: "wait" },
    { t: "10:15", n: "Michael Thomas", s: "Follow up · Dr. Rao · Room 2", st: "Waiting 5 min", tone: "wait" },
    { t: "10:45", n: "Priya Menon", s: "Review · Dr. Patel · Room 1", st: "Arrived", tone: "arr" },
    { t: "11:00", n: "Marcus Lee", s: "Consultation · Dr. Rao · Room 2", st: "Scheduled", tone: "sch" },
    { t: "11:30", n: "Anita Shah", s: "Blood pressure check · Nurse Ellis · Room 3", st: "Scheduled", tone: "sch" },
  ],
  needs: ["2 follow-ups overdue", "1 patient waiting more than 10 minutes", "2 low stock alerts, Gloves, 4 boxes remaining"],
  cal: [
    { p: "Dr. Patel", role: "General practice", items: [
      { t: 9.25, d: 0.5, n: "Daniel Cooper", s: "Follow up", st: "Completed", tone: "sch" },
      { t: 10, d: 0.5, n: "Sarah Johnson", s: "Consultation", st: "Waiting", tone: "wait" },
      { t: 10.75, d: 0.5, n: "Priya Menon", s: "Review", st: "Arrived", tone: "arr" },
      { t: 11.5, d: 0.5, n: "Olivia Bennett", s: "Health check", st: "Scheduled", tone: "sch", dashed: true },
    ] },
    { p: "Dr. Rao", role: "General practice", items: [
      { t: 9, d: 0.5, n: "Grace Nguyen", s: "Health check", st: "Completed", tone: "sch" },
      { t: 10.25, d: 0.5, n: "Michael Thomas", s: "Follow up", st: "Waiting", tone: "wait" },
      { t: 11, d: 0.5, n: "Marcus Lee", s: "Consultation", st: "Scheduled", tone: "sch", dashed: true },
    ] },
    { p: "Nurse Ellis", role: "Nursing", items: [
      { t: 9.5, d: 0.5, n: "Emily Carter", s: "Vaccination", st: "Completed", tone: "sch" },
      { t: 11.5, d: 0.5, n: "Anita Shah", s: "Blood pressure check", st: "Scheduled", tone: "sch", dashed: true },
    ] },
  ],
  gaps: 5,
  fchips: [["3", "Due today"], ["2", "Overdue"], ["5", "Upcoming"], ["1", "Completed"]],
  ftabs: ["Due today 3", "Overdue 2", "Upcoming 5", "Completed 1"], fon: 2, fagent: "EVI found 5 patients needing attention.",
  fups: [
    ["Michael Thomas", "Oct 7, 2026, Follow up", "Routine review", "Blood pressure review.", "Nov 4, 2026", "Dr. Rao"],
    ["Sarah Johnson", "Oct 7, 2026, Consultation", "Treatment continuation", "Review the medication list.", "Oct 21, 2026", "Dr. Patel"],
    ["Emily Carter", "Oct 7, 2026, Vaccination", "Recall", "Second dose of the vaccination course.", "Nov 11, 2026", "Nurse Ellis"],
    ["Daniel Cooper", "Sep 9, 2026, Health check", "Routine review", "Yearly health check.", "Sep 2027", "Dr. Patel"],
  ],
  services: [["Consultation", "2 providers"], ["Follow up", "3 providers"], ["Review", "2 providers"], ["Health check", "2 providers"], ["Blood pressure check", "1 provider"], ["Vaccination", "1 provider"], ["Medication review", "2 providers"]],
};

const booking = (d: ClinicData) => <ServicesBookingScreen services={d.services} user={d.doc} label={`The Online booking screen of the EVOQ app for a ${d.noun}, redrawn with sample data: the services patients can book with the number of providers for each, the booking rules, and the snippet that puts the page on a website.`} />;

export const PhysioTodayScreen = () => <ClinicToday d={PHYSIO} />;
export const PhysioCalendarScreen = () => <ClinicCalendar d={PHYSIO} />;
export const PhysioFollowUpsScreen = () => <ClinicFollowUps d={PHYSIO} />;
export const PhysioBookingScreen = () => booking(PHYSIO);
export const DermTodayScreen = () => <ClinicToday d={DERM} />;
export const DermCalendarScreen = () => <ClinicCalendar d={DERM} />;
export const DermFollowUpsScreen = () => <ClinicFollowUps d={DERM} />;
export const DermBookingScreen = () => booking(DERM);
export const GeneralTodayScreen = () => <ClinicToday d={GENERAL} />;
export const GeneralCalendarScreen = () => <ClinicCalendar d={GENERAL} />;
export const GeneralFollowUpsScreen = () => <ClinicFollowUps d={GENERAL} />;
export const GeneralBookingScreen = () => booking(GENERAL);

/* ---------- the patient header the visit screens share ---------- */
function Who2({ name, meta, tags, a, b }: { name: string; meta: string; tags: ReactNode; a: [string, string]; b: [string, string] }) {
  return (
    <div className="sk-pt">
      <Init name={name} big />
      <div className="sk-ptn"><strong>{name}</strong><span className="dn-flags"><small>{meta}</small>{tags}</span></div>
      <div className="sk-ptk"><span>{a[0]}<b>{a[1]}</b></span><span>{b[0]}<b>{b[1]}</b></span></div>
    </div>
  );
}
const Lines = ({ items }: { items: [string, string][] }) => (
  <ul className="cl-lines">{items.map(([a, b]) => <li key={a}><span>{a}</span><b>{b}</b></li>)}</ul>
);

/* ---------- Physiotherapy: the visit ---------- */
export function PhysioVisitScreen() {
  return (
    <Frame page="Visits" user="Dr. Mehta" label="A visit in the EVOQ app for a physiotherapy clinic, redrawn with sample data: progress measurements, the exercise and home-care plan, session notes and the next appointment.">
      <Who2 name="David Wilson" meta="P-30112 · 47 yrs" tags={<><i>Assessment</i><i>Note: Lower back</i></>} a={["Visit", "Today, 9:30 AM"]} b={["Provider", "Dr. Mehta"]} />
      <div className="cl-two">
        <section className="sk-panel" aria-label="Progress measurements">
          <h4>Progress measurements</h4>
          <Lines items={[["Pain at rest", "3 out of 10"], ["Pain on bending forward", "6 out of 10"], ["Forward bend, fingertips to", "Mid shin"], ["Walking tolerance", "15 minutes"]]} />
        </section>
        <section className="sk-panel" aria-label="Exercise and home-care plan">
          <h4>Exercise and home-care plan</h4>
          <Lines items={[["Pelvic tilts", "3 x 10"], ["Cat and camel", "2 x 10"], ["Bridges", "3 x 8"], ["Walking", "2 x 10 minutes"]]} />
        </section>
      </div>
      <div className="cl-two">
        <section className="sk-panel" aria-label="Session notes">
          <h4>Session notes</h4>
          <p className="cl-text">First assessment. Pain in the lower back for three weeks, worse after sitting. Plan: manual therapy and a home exercise plan, with a review in one week.</p>
        </section>
        <section className="sk-panel" aria-label="Follow-up task and next appointment">
          <h4>Follow-up task and next appointment</h4>
          <p className="sk-line"><b>Review session</b> · Oct 14, 2026, 10:00 AM · Dr. Mehta <Pill tone="visit">Confirmed</Pill></p>
        </section>
      </div>
    </Frame>
  );
}

/* ---------- Physiotherapy: missed appointments ---------- */
const MISSED: [string, string, string, string, [string, Tone]][] = [
  ["Priya Menon", "Physiotherapy session · Dr. Mehta", "Oct 7, 9:45 AM", "Dr. Mehta", ["No-show", "over"]],
  ["Rahul Verma", "Session · Dr. Singh", "Oct 6, 2:30 PM", "Dr. Singh", ["Cancelled", "wait"]],
  ["Emily Carter", "Review session · Dr. Mehta", "Oct 5, 11:00 AM", "Dr. Mehta", ["No-show", "over"]],
  ["Tom Reyes", "Reassessment · Dr. Singh", "Oct 2, 9:15 AM", "Dr. Singh", ["Cancelled", "wait"]],
];

export function PhysioMissedScreen() {
  return (
    <Frame page="Follow-ups" user="Dr. Mehta" label="A list of missed appointments in the EVOQ app for a physiotherapy clinic, redrawn with sample data: four sessions that were a no-show or cancelled, with the date, the provider and a way to schedule again.">
      <Head title="Missed appointments" sub="Sessions that did not take place" chips={[["2", "No-show"], ["2", "Cancelled"]]} />
      <div className="sk-banner" aria-hidden="true"><span>EVI found 4 missed appointments for your team to review.</span><b>Review list</b></div>
      <Table
        cols={[{ h: "Patient", cls: "p1" }, { h: "Session", cls: "w" }, { h: "Date", cls: "mid" }, { h: "Status", cls: "s" }, { h: "Actions", cls: "r lo" }]}
        wide="minmax(0,1.2fr) minmax(0,1.8fr) 130px 100px 150px"
        mid="minmax(0,1fr) minmax(0,1.5fr) 120px 100px"
        narrow="minmax(0,1fr) auto"
        rows={MISSED.map(([n, s, when, , st]) => [
          <Who key="a" name={n} />, <span key="b">{s}</span>, <span key="c">{when}</span>, <Pill key="d" tone={st[1]}>{st[0]}</Pill>, <em key="e" className="sk-act">Schedule appointment</em>,
        ])}
      />
    </Frame>
  );
}

/* ---------- Dermatology: the record with photos ---------- */
const PHOTOS: [string, string, "Before" | "After"][] = [
  ["Front", "Sep 18", "Before"], ["Left profile", "Sep 18", "Before"], ["Right profile", "Sep 18", "Before"],
  ["Front", "Oct 7", "After"], ["Left profile", "Oct 7", "After"], ["Right profile", "Oct 7", "After"],
];
const Silhouette = () => (
  <svg viewBox="0 0 60 60" aria-hidden="true"><circle cx="30" cy="23" r="10" fill="#C9D6E2" /><path d="M10 54c2-12 10-18 20-18s18 6 20 18z" fill="#C9D6E2" /></svg>
);

export function DermRecordScreen() {
  return (
    <Frame page="Patients" user="Dr. Rao" label="A patient record in the EVOQ app for a dermatology clinic, redrawn with sample data: before and after photo sets for the front and both profiles, with compare, and the assessment notes.">
      <Who2 name="Priya Menon" meta="P-20455 · 34 yrs" tags={<><i className="dn-alert">Skin: Sensitive skin</i><i>Review visit</i></>} a={["Next appointment", "Oct 14, 10:00 AM"]} b={["Last visit", "Oct 7, Treatment review"]} />
      <section className="sk-panel" aria-label="Photos">
        <div className="cl-phead">
          <h4>Photos</h4>
          <span className="dn-seg" aria-hidden="true"><span className="on">All (6)</span><span>Before (3)</span><span>During (0)</span><span>After (3)</span></span>
          <span className="cl-btns" aria-hidden="true"><em className="sk-act">Compare</em><em className="sk-act primary">Capture or upload</em></span>
        </div>
        <ul className="cl-photos">
          {PHOTOS.map(([view, date, stage]) => (
            <li key={`${stage}${view}`}>
              <span className="cl-tile"><Silhouette /><i className={stage === "After" ? "after" : ""}>{stage}</i></span>
              <b>{view}</b><small>{date}</small>
            </li>
          ))}
        </ul>
      </section>
      <section className="sk-panel" aria-label="Assessment">
        <h4>Assessment</h4>
        <p className="cl-text">Redness on both cheeks, worse after sun. Patch test result reviewed. Continue the gentle routine and compare the photos at the next review.</p>
      </section>
    </Frame>
  );
}

/* ---------- General: the visit ---------- */
export function GeneralVisitScreen() {
  return (
    <Frame page="Visits" user="Dr. Rao" label="A visit in the EVOQ app for a general clinic, redrawn with sample data: visit notes, forms and consent with their status, and the follow-up task with the next appointment.">
      <Who2 name="Michael Thomas" meta="P-20287 · 58 yrs" tags={<><i className="dn-alert">Allergy: Latex</i><i>Follow up</i></>} a={["Visit", "Today, 10:15 AM"]} b={["Provider", "Dr. Rao"]} />
      <div className="cl-two">
        <section className="sk-panel" aria-label="Visit notes">
          <h4>Visit notes</h4>
          <p className="cl-text">Follow up on blood pressure. Home readings reviewed. No new symptoms. Medication unchanged. Review in four weeks.</p>
        </section>
        <section className="sk-panel" aria-label="Forms and consent">
          <h4>Forms and consent</h4>
          <ul className="cl-lines">
            <li><span>Consent to treatment</span><Pill tone="arr">Signed</Pill></li>
            <li><span>Medical history</span><Pill tone="arr">Signed</Pill></li>
            <li><span>Medication list</span><Pill tone="sch">Document</Pill></li>
          </ul>
        </section>
      </div>
      <section className="sk-panel" aria-label="Follow-up task and next appointment">
        <h4>Follow-up task and next appointment</h4>
        <p className="sk-line"><b>Blood pressure review</b> · Nov 4, 2026, 10:15 AM · Dr. Rao <Pill tone="visit">Confirmed</Pill></p>
      </section>
    </Frame>
  );
}

/* ---------- styles ---------- */
export const clinicsCss = `
  .cl-two{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;align-items:stretch}
  .cl-lines{list-style:none;margin:0;padding:0}
  .cl-lines li{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:9px 0;border-top:1px solid ${T.line};font-size:13px}
  .cl-lines li:first-child{border-top:0}
  .cl-lines b{font-weight:600;color:${T.navy};text-align:right}
  .cl-text{margin:0;font-size:13.5px;line-height:1.55;color:${T.slate}}
  .cl-phead{display:flex;flex-wrap:wrap;align-items:center;gap:8px 14px;margin-bottom:12px}
  .cl-phead h4{margin:0}
  .cl-btns{display:flex;gap:8px;margin-left:auto}
  .cl-photos{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:12px}
  .cl-photos li{display:grid;gap:1px}
  .cl-photos b{margin-top:6px;font-size:12.5px}.cl-photos small{font-size:12px;color:${T.soft}}
  .cl-tile{position:relative;display:grid;place-items:center;aspect-ratio:1;border-radius:12px;background:linear-gradient(160deg,#F1F5F9,#E3EAF1);box-shadow:inset 0 0 0 1px ${T.line}}
  .cl-tile svg{width:56%;height:auto}
  .cl-tile i{position:absolute;top:6px;right:6px;padding:2px 7px;border-radius:6px;background:rgba(255,255,255,.92);font-style:normal;font-size:11.5px;font-weight:600;color:#475569}
  .cl-tile i.after{background:${T.blue};color:#fff}

  @container (max-width:760px){
    .cl-photos{grid-template-columns:repeat(3,minmax(0,1fr))}
  }
  @container (max-width:600px){
    .cl-two{grid-template-columns:1fr}
  }
  @container (max-width:520px){
    .cl-photos{grid-template-columns:repeat(2,minmax(0,1fr))}
    .cl-btns{margin-left:0}
  }
`;
