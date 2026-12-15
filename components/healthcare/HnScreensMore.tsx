import { Face, Frame, Pill, ScreenStyles, type Tone } from "./HnScreens";
import { T } from "./hnTheme";
import { dentalCss } from "./HnScreensDental";
import { clinicsCss } from "./HnScreensClinics";

/* The rest of the screen kit (docs/healthcare-landing-plan.md, section 7), in the same frame as HnScreens.tsx. Every figure and name is read from
   the EVOQ demo app (https://healthcare-unified-platform.vercel.app/). Solutions tabs: Enquiries board, Campaigns, Billing. Feature tabs:
   Calendar, Online booking, Patient record, Follow-ups, Campaign audience, Conversion tables, Ask EVI. (Today, Enquiries flow and Analytics are
   in HnScreens.tsx.) Each screen is used once per page. */

const Chips = ({ items }: { items: [string, string][] }) => <div className="sk-chips">{items.map(([n, l]) => <span key={l}><b>{n}</b>{l}</span>)}</div>;
const Head = ({ title, sub, chips }: { title: string; sub: string; chips?: [string, string][] }) => (
  <div className="sk-head"><div><strong>{title}</strong><small>{sub}</small></div>{chips ? <Chips items={chips} /> : null}</div>
);

/* ---------- Enquiries, Board view ---------- */
type Card = { n: string; s: string; src: string; next: string; od?: boolean; who: string; act: string; booked?: boolean };
const COLS: { t: string; c: number; d: string; cards: Card[] }[] = [
  { t: "New", c: 12, d: "Waiting for first contact", cards: [
    { n: "Owen Reeves", s: "General enquiry", src: "Website form · Oct 6", next: "Make first contact · Oct 8", who: "Meera Iyer", act: "Mark contacted" },
    { n: "Maya Jensen", s: "Dental consultation", src: "Campaign · Oct 6", next: "Make first contact · Oct 6 (overdue)", od: true, who: "Meera Iyer", act: "Mark contacted" },
  ] },
  { t: "Contacted", c: 15, d: "In conversation", cards: [
    { n: "Caleb Frost", s: "Consultation", src: "Walk-in · Oct 6", next: "Follow up on questions · Oct 5 (overdue)", od: true, who: "Meera Iyer", act: "Book" },
    { n: "Liam Larsen", s: "Physiotherapy session", src: "Campaign · Oct 6", next: "Follow up on questions · Oct 10", who: "Meera Iyer", act: "Book" },
  ] },
  { t: "Appointment booked", c: 11, d: "Won", cards: [
    { n: "Caleb Quinn", s: "Dental consultation", src: "Campaign · Oct 6", next: "Patient", who: "Meera Iyer", act: "View appointment", booked: true },
    { n: "Sofia Larsen", s: "General enquiry", src: "Campaign · Oct 2", next: "Patient", who: "Tom Reyes", act: "View appointment", booked: true },
  ] },
];

export function EnquiriesBoardScreen() {
  return (
    <Frame page="Enquiries" label="The Enquiries screen of the EVOQ app in its Board view, redrawn with sample data: 27 open enquiries, 12 follow-ups overdue, 11 appointments booked.">
      <Head title="Enquiries" sub="People who have asked about your services, from first contact to booked appointment" />
      <div className="sk-stats" aria-hidden="true">
        {[["27", "Open enquiries"], ["12", "Follow-ups overdue"], ["11", "Appointments booked"], ["23%", "Enquiry to appointment"]].map(([n, l]) => <div key={l}><b className={l.startsWith("Follow") ? "od" : ""}>{n}</b><span>{l}</span></div>)}
      </div>
      <div className="sk-board">
        {COLS.map((c) => (
          <section key={c.t} aria-label={c.t}>
            <h4><span>{c.t}</span><i>{c.c}</i></h4>
            <p className="sk-sub">{c.d}</p>
            {c.cards.map((k, i) => (
              <article key={k.n} className={`sk-card${i ? " second" : ""}`}>
                <b>{k.n}</b><span>{k.s}</span><small>{k.src}</small>
                <p className={k.od ? "od" : k.booked ? "ok" : ""}>{k.next}</p>
                <div><Face name={k.who} s={26} /><em className={`sk-act${k.act === "Book" ? " primary" : ""}`}>{k.act}</em></div>
              </article>
            ))}
          </section>
        ))}
      </div>
    </Frame>
  );
}

/* ---------- Campaigns, list ---------- */
const CAMPAIGNS: { n: string; id: string; ch: string; st: string; tone: Tone; aud: string; when: string }[] = [
  { n: "Autumn skin refresh", id: "C-1001", ch: "Email", st: "Run in demo mode", tone: "arr", aud: "7 eligible of 21", when: "Run Sep 20, 2026" },
  { n: "New patient welcome", id: "C-1002", ch: "Email", st: "Scheduled (demo)", tone: "visit", aud: "0 eligible of 2", when: "For Oct 20, 2026" },
  { n: "Winter wellness check", id: "C-1003", ch: "SMS", st: "Draft", tone: "sch", aud: "0 eligible of 60", when: "Created Oct 5, 2026" },
];

export function CampaignsScreen() {
  return (
    <Frame page="Campaigns" label="The Campaigns screen of the EVOQ app, redrawn with sample data: three campaigns by channel, status, audience and schedule.">
      <Head title="Campaigns" sub="Plan marketing messages and see who is eligible to receive them" chips={[["3", "All campaigns"], ["1", "Drafts"], ["1", "Scheduled"]]} />
      <ul className="sk-camp">
        {CAMPAIGNS.map((c) => (
          <li key={c.id}>
            <span className="sk-who"><b>{c.n}</b><small>{c.id}</small></span>
            <span className="sk-ch">{c.ch}</span>
            <Pill tone={c.tone}>{c.st}</Pill>
            <span className="sk-aud">{c.aud}</span>
            <span className="sk-when">{c.when}</span>
          </li>
        ))}
      </ul>
      <p className="sk-note">Marketing goes only to people with explicit consent.</p>
    </Frame>
  );
}

/* ---------- Billing ---------- */
const INVOICES: { id: string; n: string; d: string; tot: string; paid: string; bal: string; st: string; tone: Tone }[] = [
  { id: "INV-1046", n: "Sarah Johnson", d: "Sep 25", tot: "$240.00", paid: "$0.00 paid", bal: "$240.00", st: "Issued", tone: "wait" },
  { id: "INV-1045", n: "Hannah Brooks", d: "Sep 23", tot: "$320.00", paid: "$240.00 paid", bal: "$80.00", st: "Partially paid", tone: "visit" },
  { id: "INV-1044", n: "Sarah Johnson", d: "Sep 18", tot: "$960.00", paid: "$960.00 paid", bal: "None", st: "Paid", tone: "arr" },
  { id: "INV-1047", n: "Daniel Cooper", d: "Sep 15", tot: "$150.00", paid: "$150.00 paid", bal: "None", st: "Paid", tone: "arr" },
  { id: "INV-1042", n: "Priya Menon", d: "Sep 10", tot: "$885.00", paid: "$885.00 paid", bal: "None", st: "Paid", tone: "arr" },
];

export function BillingScreen() {
  return (
    <Frame page="Billing" label="The Billing screen of the EVOQ app, redrawn with sample data: eight invoices, 320 dollars outstanding across two invoices.">
      <Head title="Billing" sub="Invoices and balances across patients. Open a patient's financials to act on a record." chips={[["8", "Invoices"], ["$320.00", "Outstanding"]]} />
      <ul className="sk-inv">
        {INVOICES.map((i) => (
          <li key={i.id}>
            <span className="sk-who"><b>{i.n}</b><small>{i.id} · {i.d}, 2026</small></span>
            <span className="sk-amt"><b>{i.tot}</b><small>{i.paid}</small></span>
            <span className="sk-bal"><small>Balance</small><b>{i.bal}</b></span>
            <Pill tone={i.tone}>{i.st}</Pill>
          </li>
        ))}
      </ul>
    </Frame>
  );
}

/* ---------- Calendar, Day view by provider ---------- */
type Appt = { t: number; n: string; s: string; st: string; tone: Tone; dashed?: boolean };
const CAL: { p: string; role: string; items: Appt[]; gap?: [number, number, string] }[] = [
  { p: "Dr. Patel", role: "Medical aesthetics", items: [
    { t: 9.25, n: "Daniel Cooper", s: "Follow-up", st: "Completed", tone: "sch" },
    { t: 10, n: "Sarah Johnson", s: "Injectable treatment", st: "Waiting", tone: "wait" },
    { t: 10.75, n: "Priya Menon", s: "Treatment review", st: "Arrived", tone: "arr" },
    { t: 11.5, n: "Olivia Bennett", s: "Injectable treatment", st: "Confirmed", tone: "visit", dashed: true },
  ] },
  { p: "Dr. Rao", role: "Dermatology", items: [
    { t: 9, n: "Grace Nguyen", s: "Skin consultation", st: "Completed", tone: "sch" },
    { t: 10.25, n: "Michael Thomas", s: "Follow-up", st: "Waiting", tone: "wait" },
    { t: 11, n: "Marcus Lee", s: "Skin consultation", st: "Scheduled", tone: "sch", dashed: true },
  ], gap: [11.5, 13, "Schedule gap, 11:30 AM to 1:30 PM"] },
  { p: "Dr. Mehta", role: "Physiotherapy & dental", items: [
    { t: 10, n: "David Wilson", s: "Physiotherapy session", st: "In visit", tone: "visit" },
    { t: 10.5, n: "Anita Shah", s: "Physiotherapy session", st: "Waiting", tone: "wait" },
    { t: 11.5, n: "Daniel Cooper", s: "Physiotherapy session", st: "Confirmed", tone: "visit", dashed: true },
  ] },
];
const HOUR = 76, START = 9;
const clock = (t: number) => { const h = Math.floor(t), m = Math.round((t - h) * 60); return `${h > 12 ? h - 12 : h}:${String(m).padStart(2, "0")}`; };

export function CalendarScreen() {
  return (
    <Frame page="Calendar" label="The Calendar screen of the EVOQ app in its Day view by provider, redrawn with sample data: three providers, their appointments and seven schedule gaps found by the EVI.">
      <Head title="Calendar" sub="Wednesday, October 7, 2026" />
      <div className="sk-calbar" aria-hidden="true">
        <div className="sk-seg"><span className="on">Day</span><span>Week</span><span>Month</span></div>
        <span className="sk-agent">EVI found 7 schedule gaps today</span>
      </div>
      <div className="sk-cal" aria-hidden="true">
        <div className="sk-cal-hours">{[9, 10, 11, 12].map((h) => <i key={h} style={{ top: (h - START) * HOUR }}>{h === 12 ? "12 PM" : `${h} AM`}</i>)}</div>
        {CAL.map((c) => (
          <div key={c.p} className="sk-cal-col">
            <p><b>{c.p}</b><small>{c.role}</small></p>
            <div className="sk-cal-grid" style={{ height: 4 * HOUR }}>
              {c.gap ? <span className="sk-gap" style={{ top: (c.gap[0] - START) * HOUR, height: Math.min((c.gap[1] - c.gap[0]) * HOUR, 4 * HOUR - (c.gap[0] - START) * HOUR) }}>{c.gap[2]}</span> : null}
              {c.items.map((a) => (
                <span key={a.n + a.t} className={`sk-appt ${a.tone}${a.dashed ? " dash" : ""}`} style={{ top: (a.t - START) * HOUR + 1, height: HOUR / 2 - 3 }}>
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
            <ul className="sk-rows">
              {c.items.map((a) => (
                <li key={a.n + a.t}><time>{clock(a.t)}</time><span className="sk-who"><b>{a.n}</b><small>{a.s}</small></span><Pill tone={a.tone}>{a.st}</Pill></li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </Frame>
  );
}

/* ---------- Online booking, settings ---------- */
const SERVICES: [string, string][] = [["Consultation", "2 providers"], ["Follow-up", "3 providers"], ["Skin consultation", "2 providers"], ["Injectable treatment", "1 provider"], ["Physiotherapy session", "1 provider"], ["Dental consultation", "1 provider"], ["Treatment review", "3 providers"]];

export function OnlineBookingScreen() {
  return (
    <Frame page="Online booking" label="The Online booking screen of the EVOQ app, redrawn with sample data: the services people can book, the booking rules, and the snippet that puts the page on a website.">
      <Head title="Online Bookings" sub="Let people book themselves, and see what they booked" />
      <div className="sk-two">
        <section className="sk-panel" aria-label="Services people can book">
          <h4>Services people can book</h4>
          <ul className="sk-svc">{SERVICES.map(([n, p]) => <li key={n}><span>{n}</span><small>{p}</small><i aria-hidden="true" /></li>)}</ul>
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

/* ---------- Patient record, Overview (no photos of faces) ---------- */
export function PatientRecordScreen() {
  return (
    <Frame page="Patients" label="A patient record in the EVOQ app, redrawn with sample data: alerts, consent on file, a treatment plan with three of six steps completed, and what needs action.">
      <div className="sk-pt">
        <Face name="Sarah Johnson" s={52} />
        <div className="sk-ptn"><strong>Sarah Johnson</strong><small>P-10248 · 38 yrs</small><span className="sk-tags"><i>Skin: Sensitive skin</i><i>VIP</i><i>Regular</i><i>Injectables</i></span></div>
        <div className="sk-ptk"><span>Next appointment<b>Oct 15, 10:00 AM</b></span><span>Last visit<b>Sep 18, Injectable treatment</b></span></div>
      </div>
      <div className="sk-tabs" aria-hidden="true">{["Overview", "Appointments", "Care history", "Photos", "Documents & forms", "Financials"].map((t, i) => <span key={t} className={i === 0 ? "on" : ""}>{t}</span>)}</div>
      <div className="sk-two">
        <div className="sk-stack">
          <section className="sk-panel" aria-label="Before this appointment">
            <h4>Next appointment</h4>
            <p className="sk-line"><b>Treatment review</b> · Oct 15, 2026, 10:00 AM · Dr. Patel <Pill tone="visit">Confirmed</Pill></p>
            <ul className="sk-check"><li>Review 1 recorded alert</li><li>Medical history on file (Sep 4)</li><li>Last visit Sep 18: Injectable treatment</li></ul>
          </section>
          <section className="sk-panel" aria-label="Treatment plan">
            <h4>Forehead and eye-area programme</h4>
            <div className="sk-prog"><span style={{ width: "50%" }} /></div>
            <p className="sk-sub">3 of 6 steps recorded as completed · Next: Maintenance treatment, Oct 7 (scheduled)</p>
          </section>
        </div>
        <div className="sk-stack">
          <section className="sk-panel" aria-label="Safety and medical information">
            <h4>Safety and medical information</h4>
            <ul className="sk-check plain"><li><b>Skin: Sensitive skin</b> (Low severity)</li><li>Medical history reviewed, Sep 4, 2026</li><li>Signed consent on file, Sep 18, 2026</li><li>No forms awaiting signature</li></ul>
          </section>
          <section className="sk-att" aria-label="Needs action">
            <h4>Needs action <span>2</span></h4>
            <ul><li>Post-treatment follow-up, due Oct 14</li><li>Outstanding balance, unpaid invoice</li></ul>
          </section>
        </div>
      </div>
    </Frame>
  );
}

/* ---------- Follow-ups ---------- */
const FUPS: { n: string; ty: string; due: string; who: string; st: string }[] = [
  { n: "Michael Thomas", ty: "Routine review", due: "Today", who: "Dr. Rao", st: "Due today" },
  { n: "Daniel Cooper", ty: "Treatment continuation", due: "Today", who: "Tom Reyes", st: "Due today" },
  { n: "Emily Carter", ty: "Post-treatment", due: "Today", who: "Dr. Patel", st: "Due today" },
];

export function FollowUpsScreen() {
  return (
    <Frame page="Follow-ups" label="The Follow-ups screen of the EVOQ app, redrawn with sample data: three due today, two overdue, five upcoming, and EVI finding five patients needing attention.">
      <Head title="Follow-ups" sub="Patients who need to return or be contacted" chips={[["3", "Due today"], ["2", "Overdue"], ["5", "Upcoming"], ["1", "Completed"]]} />
      <div className="sk-banner" aria-hidden="true"><span>EVI found 5 patients needing attention.</span><b>Review follow-ups</b></div>
      <div className="sk-tabs" aria-hidden="true">{["Due today 3", "Overdue 2", "Upcoming 5", "Completed 1"].map((t, i) => <span key={t} className={i === 0 ? "on" : ""}>{t}</span>)}</div>
      <ul className="sk-rows sk-fu">
        {FUPS.map((f) => (
          <li key={f.n}>
            <Face name={f.n} />
            <span className="sk-who"><b>{f.n}</b><small>{f.ty} · {f.who}</small></span>
            <span className="sk-acts" aria-hidden="true"><em className="sk-act">Schedule appointment</em><em className="sk-act">Complete</em></span>
            <Pill tone="wait">{f.st}</Pill>
          </li>
        ))}
      </ul>
    </Frame>
  );
}

/* ---------- Campaign audience ---------- */
const ELIGIBLE = ["Anita Shah", "Grace Nguyen", "Michael Thomas", "Olivia Bennett", "Priya Menon", "Rahul Verma"];

export function CampaignAudienceScreen() {
  return (
    <Frame page="Campaigns" label="A campaign in the EVOQ app, redrawn with sample data: 21 patients match the audience, 7 are eligible because they agreed to email marketing and 14 are left out.">
      <Head title="Autumn skin refresh" sub="C-1001 · created Sep 10, 2026 by Marketing team" chips={[["Email", "Channel"]]} />
      <div className="sk-two">
        <section className="sk-panel" aria-label="Audience">
          <h4>Audience</h4>
          <p className="sk-sub">Active patient · any source</p>
          <div className="sk-figs three"><div><b>21</b><span>Match the filters</span></div><div><b className="g">7</b><span>Eligible</span></div><div><b>14</b><span>Left out</span></div></div>
          <p className="sk-sub">Only people with explicit email marketing consent and a way to be reached are eligible.</p>
          <ul className="sk-why"><li><b>12</b>No marketing consent recorded</li><li><b>2</b>Marketing consent not granted (earlier record, details unknown)</li></ul>
        </section>
        <div className="sk-stack">
          <section className="sk-panel" aria-label="Eligible recipients">
            <h4>Eligible recipients</h4>
            <ul className="sk-elig">{ELIGIBLE.map((n) => <li key={n}><Face name={n} s={26} /><span>{n}</span></li>)}</ul>
            <p className="sk-more">Show all 7</p>
          </section>
          <section className="sk-panel" aria-label="Message">
            <h4>Message</h4>
            <p className="sk-subj">Refresh your skin this autumn</p>
            <p className="sk-sub">Hello, we are offering a skin consultation this autumn. Reply to this email or call us to book a time…</p>
          </section>
        </div>
      </div>
    </Frame>
  );
}

/* ---------- Marketing Insights, conversion tables ---------- */
const BY_SOURCE: [string, string, string, string][] = [
  ["Website form", "13", "2", "15%"], ["Walk-in", "9", "0", "0%"], ["Campaign", "7", "4", "57%"], ["Phone call", "5", "0", "0%"], ["Social media", "3", "1", "33%"], ["Patient referral", "1", "0", "0%"],
];
const BY_SERVICE: [string, string, string, string][] = [["Dental consultation", "5", "2", "40%"], ["Skin consultation", "5", "1", "20%"], ["Consultation", "6", "1", "17%"]];

export function ConversionScreen() {
  return (
    <Frame page="Marketing Insights" label="Marketing Insights in the EVOQ app, redrawn with sample data: 38 enquiries in 30 days, 7 became appointments, 18 percent, with conversion by source and by service.">
      <Head title="Marketing Insights" sub="Where do enquiries come from and how many become appointments?" />
      <div className="sk-filters" aria-hidden="true"><span>Last 30 days</span><small>Sep 8 to Oct 7, 2026</small></div>
      <div className="sk-figs">
        <div><b>38</b><span>Enquiries</span><small>Enquiries received in the range.</small></div>
        <div><b>7</b><span>Became appointments</span><small>Enquiries linked to an appointment that is not cancelled or missed.</small></div>
        <div><b>18%</b><span>Enquiry to appointment</span><small>Became appointments divided by enquiries received.</small></div>
        <div><b>26</b><span>Still open</span><small>New or contacted.</small></div>
      </div>
      <div className="sk-two eq">
        <section className="sk-panel" aria-label="Conversion by source">
          <h4>Conversion by source</h4>
          <table className="sk-tbl"><thead><tr><th>Source</th><th>Enquiries</th><th>Booked</th><th>Rate</th></tr></thead>
            <tbody>{BY_SOURCE.map(([a, b, c, d]) => <tr key={a}><td>{a}</td><td>{b}</td><td>{c}</td><td className={d === "57%" ? "hi" : ""}>{d}</td></tr>)}</tbody></table>
        </section>
        <section className="sk-panel" aria-label="Conversion by service">
          <h4>Conversion by service</h4>
          <table className="sk-tbl"><thead><tr><th>Requested</th><th>Enquiries</th><th>Booked</th><th>Rate</th></tr></thead>
            <tbody>{BY_SERVICE.map(([a, b, c, d]) => <tr key={a}><td>{a}</td><td>{b}</td><td>{c}</td><td>{d}</td></tr>)}</tbody></table>
        </section>
      </div>
    </Frame>
  );
}

/* ---------- Ask EVI and its plans ---------- */
const AGENTS: [string, string][] = [
  ["Follow-up plan", "5 patients need attention"],
  ["Appointment plan", "7 schedule gaps today"],
  ["Visit preparation plan", "14 upcoming visits to prepare"],
  ["Practice insights plan", "4 observations from today's activity"],
  ["No-show plan", "1 no-show today"],
  ["Recall plan", "6 patients due to return"],
];

export function AskEviScreen() {
  return (
    <Frame page="Ask EVI" label="Ask EVI in the EVOQ app, redrawn with sample data: the answer to who is waiting now, and the six EVI plans with what each found this morning.">
      <div className="sk-two evi">
        <section className="sk-chat" aria-label="Ask EVI">
          <div className="sk-chat-h"><i className="sk-evi" aria-hidden="true">E</i><span><b>EVI</b><small>Practice assistant</small></span></div>
          <p className="sk-me">Who is waiting now?</p>
          <div className="sk-ans">
            <i className="sk-fact">Documented facts</i>
            <p>3 patients are currently waiting.</p>
            <ul>
              {[["Sarah Johnson", "10:00 AM · Injectable treatment", "12 min"], ["Michael Thomas", "10:15 AM · Follow-up", "5 min"], ["Anita Shah", "10:30 AM · Physiotherapy session", "4 min"]].map(([n, s, m]) => (
                <li key={n}><Face name={n} s={28} /><span className="sk-who"><b>{n}</b><small>{s}</small></span><em>{m}</em></li>
              ))}
            </ul>
            <small className="sk-src">Source: Today&apos;s appointments</small>
          </div>
          <p className="sk-foot">EVI summarizes documented records. It does not diagnose or recommend treatment, placement or dosage.</p>
        </section>
        <section className="sk-panel" aria-label="EVI plans">
          <h4>EVI plans</h4>
          <p className="sk-sub">EVI surfaces items for your team. Nothing changes until a person approves it.</p>
          <ul className="sk-agents">{AGENTS.map(([n, r]) => <li key={n}><span className="sk-who"><b>{n}</b><small>{r}</small></span><Pill tone="arr">Enabled</Pill></li>)}</ul>
        </section>
      </div>
    </Frame>
  );
}

/* ---------- Roles and permissions (settings) ---------- */
const ROLES: [string, string, string][] = [
  ["Priya Menon", "Owner", "Full access"],
  ["Rahul Verma", "Practice manager", "Set by the owner"],
  ["Dr. Patel", "Provider", "Set by the owner"],
  ["Emily Carter", "Front desk", "Set by the owner"],
  ["Olivia Bennett", "Marketing", "No patient or appointment access"],
];
const AREAS = ["Patient data", "Clinical notes", "Photos", "Financials", "Refunds", "Inventory", "Reports", "Exports", "Settings", "AI actions", "Enquiries", "Bookings", "Campaigns"];

export function RolesScreen() {
  return (
    <Frame page="Settings" user="Priya Menon" label="Roles and permissions in the EVOQ app, redrawn with sample data: the roles, who holds them, the areas access can be set for, and the audit log of settings changes.">
      <Head title="Roles and permissions" sub="Choose what a role can see" />
      <div className="sk-two eq">
        <section className="sk-panel" aria-label="Roles">
          <h4>Roles</h4>
          <ul className="sk-roles">{ROLES.map(([n, r, a]) => <li key={r}><Face name={n} s={30} /><span><b>{r}</b><small>{n}</small></span><em className={r === "Owner" ? "own" : r === "Marketing" ? "no" : ""}>{a}</em></li>)}</ul>
        </section>
        <div className="sk-stack">
          <section className="sk-panel" aria-label="Access areas">
            <h4>Access areas</h4>
            <p className="sk-sub">Owners set these for the other roles.</p>
            <div className="sk-areas">{AREAS.map((a) => <span key={a}>{a}</span>)}</div>
          </section>
          <section className="sk-panel" aria-label="Audit log">
            <h4>Audit log</h4>
            <p className="sk-sub">Settings changes are written to an audit log.</p>
            <p className="sk-line"><b>Roles updated</b> · Priya Menon · today, 9:14 AM</p>
          </section>
        </div>
      </div>
    </Frame>
  );
}

export function AllScreenStyles() {
  return <><ScreenStyles /><style>{css}</style><style>{dentalCss}</style><style>{clinicsCss}</style></>;
}

const css = `
  .sk-roles{list-style:none;margin:0;padding:0;display:grid;gap:8px}
  .sk-roles li{display:grid;grid-template-columns:30px minmax(0,1fr) auto;align-items:center;gap:10px;padding:8px 0;border-top:1px solid ${T.line}}
  .sk-roles li:first-child{border-top:0}
  .sk-roles span{display:grid}.sk-roles b{font-size:13.5px}.sk-roles small{font-size:12px;color:${T.soft}}
  .sk-roles em{font-style:normal;font-size:11.5px;font-weight:700;padding:3px 9px;border-radius:999px;background:#F1F5F7;color:${T.soft};text-align:right}
  .sk-roles em.own{background:#DDF3E6;color:#1E7B47}.sk-roles em.no{background:#FDF0DC;color:#9A5B0B}
  .sk-areas{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}
  .sk-areas span{padding:5px 10px;border-radius:999px;background:#EEF3F7;font-size:12px;font-weight:600;color:${T.slate}}
  .sk-stats{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));border-radius:14px;box-shadow:inset 0 0 0 1px ${T.line};overflow:hidden}
  .sk-stats div{display:grid;gap:2px;padding:12px 14px;border-left:1px solid ${T.line}}.sk-stats div:first-child{border:0}
  .sk-stats b{font-family:var(--font-display),system-ui,sans-serif;font-size:22px;line-height:1.1}.sk-stats b.od{color:#B23A0E}
  .sk-stats span{font-size:12px;color:${T.soft}}
  .sk-board{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;align-items:start}
  .sk-board section{padding:12px;border-radius:14px;background:#F6F9FB}
  .sk-board h4{display:flex;justify-content:space-between;align-items:center;margin:0 0 2px}.sk-board h4 i{font-style:normal;font-size:12px;color:${T.soft}}
  .sk-board .sk-sub{margin:0 0 10px}
  .sk-card{display:grid;gap:3px;padding:11px 12px;border-radius:12px;background:#fff;box-shadow:0 1px 3px rgba(16,42,67,.12)}
  .sk-card+.sk-card{margin-top:8px}
  .sk-card b{font-size:13.5px}.sk-card>span{font-size:12.5px}.sk-card small{font-size:12px;color:${T.soft}}
  .sk-card p{margin:4px 0 0;font-size:12px;color:${T.soft}}.sk-card p.od{color:#B23A0E}.sk-card p.ok{color:#0F6B60;font-weight:700}
  .sk-card>div{display:flex;justify-content:space-between;align-items:center;margin-top:8px}
  .sk-act{font-style:normal;padding:6px 11px;border-radius:9px;background:${T.blueMist};color:${T.blue};font-size:12px;font-weight:700;white-space:nowrap}
  .sk-act.primary{background:${T.blue};color:#fff}
  .sk-camp,.sk-inv{list-style:none;margin:0;padding:0;border:1px solid ${T.line};border-radius:14px;overflow:hidden}
  .sk-camp li{display:grid;grid-template-columns:minmax(0,1.8fr) 40px 148px minmax(0,.8fr) minmax(0,.8fr);align-items:center;gap:10px;padding:12px 14px}
  .sk-camp .sk-who b{white-space:normal}
  .sk-camp li>.sk-pill{justify-self:start}
  .sk-camp li+li,.sk-inv li+li{border-top:1px solid ${T.line}}
  .sk-ch{font-size:12.5px;font-weight:700;color:${T.slate}}.sk-aud,.sk-when{font-size:12.5px;color:${T.soft}}
  .sk-note{margin:0;font-size:12.5px;color:${T.soft}}
  .sk-inv li{display:grid;grid-template-columns:minmax(0,1.4fr) minmax(0,1fr) minmax(0,.8fr) 112px;align-items:center;gap:12px;padding:12px 14px}
  .sk-inv li>.sk-pill{justify-self:start}
  .sk-inv small,.sk-amt small,.sk-bal small{display:block;font-size:12px;color:${T.soft}}
  .sk-amt b,.sk-bal b{font-size:14px}
  .sk-calbar{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px}
  .sk-agent{padding:7px 12px;border-radius:999px;background:#FFF7E8;color:#7A5200;font-size:12.5px;font-weight:700}
  .sk-cal{position:relative;display:grid;grid-template-columns:44px repeat(3,minmax(0,1fr));gap:8px;border:1px solid ${T.line};border-radius:14px;padding:10px;background:#fff}
  .sk-cal-hours{position:relative;margin-top:46px}.sk-cal-hours i{position:absolute;left:0;font-style:normal;font-size:12px;color:${T.soft};transform:translateY(-8px)}
  .sk-cal-col p{margin:0 0 8px;display:grid;line-height:1.25}.sk-cal-col p b{font-size:13.5px}.sk-cal-col p small{font-size:12px;color:${T.soft};white-space:nowrap}
  .sk-cal-grid{position:relative;border-radius:10px;background:repeating-linear-gradient(#fff 0,#fff 75px,#EDF1F4 75px,#EDF1F4 76px)}
  .sk-appt{position:absolute;left:3px;right:3px;display:grid;align-content:center;padding:2px 8px;border-radius:8px;overflow:hidden;font-size:12px;line-height:1.2}
  .sk-appt b{font-size:12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.sk-appt small{font-size:12px;opacity:.8;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .sk-appt.wait{background:#FEF3C7;color:#8A5A00}.sk-appt.visit{background:#E0ECFB;color:#1F62B3}.sk-appt.arr{background:#DDF5F0;color:#0F6B60}.sk-appt.sch{background:#EEF1F4;color:#4A5764}
  .sk-appt.dash{background:#fff;box-shadow:inset 0 0 0 1.5px currentColor;border-radius:8px;opacity:.95}
  .sk-gap{position:absolute;left:3px;right:3px;display:grid;place-items:center;padding:4px;border-radius:8px;background:repeating-linear-gradient(135deg,#FFF7E8,#FFF7E8 6px,#FFEFD0 6px,#FFEFD0 12px);color:#7A5200;font-size:12px;font-weight:700;text-align:center}
  .sk-calist{display:none;gap:14px}.sk-calist section{display:grid;gap:6px}.sk-calist h4{margin:0}.sk-calist h4 small{margin-left:8px;font-size:12px;font-weight:500;color:${T.soft}}
  .sk-stack{display:grid;gap:14px;align-content:start}
  .sk-svc{list-style:none;margin:0;padding:0;display:grid}
  .sk-svc li{display:grid;grid-template-columns:1fr auto 18px;align-items:center;gap:10px;padding:9px 0;border-top:1px solid ${T.line};font-size:13.5px;font-weight:600}
  .sk-svc li:first-child{border:0}.sk-svc small{font-size:12.5px;font-weight:500;color:${T.soft}}
  .sk-svc i{width:18px;height:18px;border-radius:50%;background:${T.mint} url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20'%3E%3Cpath d='M5.5 10.5l3 3 6-6.5' fill='none' stroke='%23102A43' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E") center/18px no-repeat}
  .sk-rules{display:grid;gap:8px;margin-bottom:12px}.sk-rules span{display:flex;justify-content:space-between;align-items:center;font-size:13.5px}.sk-rules b{font-size:13.5px}
  .sk-sw{width:36px;height:20px;border-radius:99px;background:#CBD5E1;position:relative}.sk-sw.on{background:${T.blue}}.sk-sw::after{content:"";position:absolute;top:2px;left:2px;width:16px;height:16px;border-radius:50%;background:#fff;transition:left .2s}.sk-sw.on::after{left:18px}
  .sk-code{margin:0;padding:12px 14px;border-radius:12px;background:#0F2236;color:#BFE8E2;font:500 12px/1.6 ui-monospace,Consolas,monospace;white-space:pre-wrap;word-break:break-all}
  .sk-pt{display:flex;align-items:center;gap:14px;flex-wrap:wrap}
  .sk-ptn{display:grid;gap:3px;flex:1;min-width:160px}.sk-ptn strong{font-family:var(--font-display),system-ui,sans-serif;font-size:20px}.sk-ptn small{font-size:12.5px;color:${T.soft}}
  .sk-tags{display:flex;flex-wrap:wrap;gap:6px;margin-top:4px}.sk-tags i{font-style:normal;padding:4px 10px;border-radius:999px;background:#F1F5F7;font-size:12px;font-weight:700;color:${T.slate}}
  .sk-ptk{display:flex;gap:18px;flex-wrap:wrap}.sk-ptk span{display:grid;font-size:12px;color:${T.soft}}.sk-ptk b{font-size:13px;color:${T.navy}}
  .sk-line{margin:0 0 10px;font-size:13.5px;display:flex;flex-wrap:wrap;gap:6px 8px;align-items:center}
  .sk-check{list-style:none;margin:0;padding:0;display:grid;gap:8px}
  .sk-check li{position:relative;padding-left:24px;font-size:13px;line-height:1.4}
  .sk-check li::before{content:"";position:absolute;left:0;top:2px;width:16px;height:16px;border-radius:50%;background:${T.mint} url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20'%3E%3Cpath d='M5.5 10.5l3 3 6-6.5' fill='none' stroke='%23102A43' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E") center/16px no-repeat}
  .sk-prog{height:10px;border-radius:99px;background:#E6EDF2;overflow:hidden;margin:2px 0 10px}.sk-prog span{display:block;height:100%;background:linear-gradient(90deg,${T.mint},${T.cyan})}
  .sk-banner{display:flex;flex-wrap:wrap;justify-content:space-between;gap:8px;padding:11px 14px;border-radius:12px;background:${T.blueMist};font-size:13px}
  .sk-banner b{color:${T.blue}}
  .sk-fu li{flex-wrap:nowrap}
  .sk-acts{display:flex;gap:6px}
  .sk-figs.three{grid-template-columns:repeat(3,minmax(0,1fr));margin-bottom:10px}.sk-figs b.g{color:#0F6B60}
  .sk-why{list-style:none;margin:6px 0 0;padding:0;display:grid;gap:8px}
  .sk-why li{display:flex;gap:10px;align-items:baseline;font-size:12.5px;color:${T.slate};line-height:1.4}.sk-why b{font-size:15px;color:${T.navy}}
  .sk-elig{list-style:none;margin:0 0 8px;padding:0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px 14px}
  .sk-elig li{display:flex;align-items:center;gap:8px;font-size:13px;font-weight:600}
  .sk-subj{margin:0 0 4px;font-size:14px;font-weight:700}
  .sk-two.eq{grid-template-columns:repeat(2,minmax(0,1fr))}
  .sk-tbl{width:100%;border-collapse:collapse;font-size:13px}
  .sk-tbl th{padding:6px 8px 8px 0;text-align:left;font-size:12px;font-weight:700;letter-spacing:.04em;text-transform:uppercase;color:${T.soft}}
  .sk-tbl td{padding:9px 8px 9px 0;border-top:1px solid ${T.line};font-variant-numeric:tabular-nums}
  .sk-tbl th:not(:first-child),.sk-tbl td:not(:first-child){text-align:right;padding-right:0;padding-left:10px}
  .sk-tbl td.hi{font-weight:700;color:#0F6B60}
  .sk-two.evi{grid-template-columns:minmax(0,1.1fr) minmax(0,1fr)}
  .sk-chat{display:grid;gap:12px;align-content:start;padding:16px;border-radius:16px;background:#F6F9FB}
  .sk-chat-h{display:flex;align-items:center;gap:10px}.sk-chat-h span{display:grid}.sk-chat-h b{font-size:14px}.sk-chat-h small{font-size:12px;color:${T.soft}}
  .sk-evi{display:grid;place-items:center;width:34px;height:34px;border-radius:50%;background:linear-gradient(135deg,${T.blue},${T.cyan});color:#fff;font-style:normal;font-weight:700}
  .sk-me{margin:0;justify-self:end;padding:9px 14px;border-radius:16px 16px 4px 16px;background:${T.blue};color:#fff;font-size:13.5px;font-weight:600}
  .sk-ans{display:grid;gap:8px;padding:12px;border-radius:14px 14px 14px 4px;background:#fff;box-shadow:0 1px 3px rgba(16,42,67,.12)}
  .sk-ans p{margin:0;font-size:13.5px;font-weight:600}.sk-fact{justify-self:start;font-style:normal;padding:3px 10px;border-radius:999px;background:#DDF5F0;color:#0F6B60;font-size:12px;font-weight:700}
  .sk-ans ul{list-style:none;margin:0;padding:0;display:grid;gap:8px}.sk-ans li{display:flex;align-items:center;gap:10px}.sk-ans li em{font-style:normal;font-size:12.5px;font-weight:700;color:#8A5A00}
  .sk-src{font-size:12px;color:${T.soft}}
  .sk-foot{margin:0;font-size:12px;line-height:1.45;color:${T.soft}}
  .sk-agents{list-style:none;margin:0;padding:0;display:grid}
  .sk-agents li{display:flex;align-items:center;gap:10px;padding:10px 0;border-top:1px solid ${T.line}}.sk-agents li:first-child{border:0}

  @container (max-width:600px){
    .sk-two.eq,.sk-two.evi{grid-template-columns:1fr}
    .sk-board{grid-template-columns:1fr}.sk-card.second{display:none}
    .sk-stats{grid-template-columns:repeat(2,minmax(0,1fr))}.sk-stats div:nth-child(3){border-left:0}.sk-stats div:nth-child(n+3){border-top:1px solid ${T.line}}
    .sk-camp li{grid-template-columns:minmax(0,1fr) auto;gap:6px 10px}.sk-camp .sk-ch{grid-column:1;grid-row:2}.sk-camp li>.sk-pill{grid-column:2;grid-row:1}.sk-camp .sk-aud{grid-column:1;grid-row:3}.sk-camp .sk-when{grid-column:2;grid-row:2 / span 2;text-align:right}
    .sk-inv li{grid-template-columns:minmax(0,1fr) auto}.sk-inv .sk-amt{grid-column:1}.sk-inv .sk-bal{display:none}.sk-inv li>.sk-pill{grid-column:2;grid-row:1}
    .sk-fu .sk-acts{display:none}
    .sk-cal{display:none}.sk-calist{display:grid}
  }
  @container (max-width:520px){
    .sk-elig{grid-template-columns:1fr}
    .sk-figs.three{grid-template-columns:repeat(3,minmax(0,1fr))}
    .sk-fu li{flex-wrap:wrap}
    .sk-ptk{gap:12px}
    .sk-tbl{font-size:12.5px}
  }
`;
