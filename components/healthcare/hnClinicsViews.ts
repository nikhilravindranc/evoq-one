import type { IconName } from "./HnIcons";
import type { SampleTheme } from "./hnSampleTheme";

/* The Clinics page content (docs/healthcare-clinics-microsite-plan.md, section 8). One page, many views; the view is kept in the URL as ?for=<id>.
   Pilot views are written (dental, solo, front-desk). The other views appear in the panel but are not built yet, so they open the overview.
   Every line follows the voice rules and the logic review (7b). */

export type ViewId =
  | "overview" | "new" | "solo" | "small" | "group"
  | "general" | "dental" | "aesthetics" | "dermatology" | "physiotherapy" | "multi-specialty" | "more-specialties"
  | "owner" | "practice-manager" | "provider" | "front-desk" | "marketing";

export type ScreenKey = "today" | "calendar" | "record" | "booking" | "billing" | "followups" | "enquiries" | "campaigns" | "audience" | "agents" | "flow" | "analytics" | "conversion";
export type SolutionName = "Patient Relationships" | "Practice Operations" | "Patient Engagement" | "Patient Access & Payments" | "Growth and Insights";

export const SOLUTION_ICON: Record<SolutionName, IconName> = {
  "Patient Relationships": "message", "Practice Operations": "clock", "Patient Engagement": "bell", "Patient Access & Payments": "card", "Growth and Insights": "chart",
};

export type Feature = { name: string; line: string; screen: ScreenKey };
export type Group = { solution: SolutionName; mark?: "begin" | "later"; chips: string[]; features: Feature[] };
export type Tone = "wait" | "visit" | "arr" | "sch";
/* A small piece of real app UI laid over a step photo. Each one is drawn from the screen named in `go`. */
export type FlowUi =
  | { kind: "slots"; title: string; sub: string; day: string; slots: string[]; on: number }
  | { kind: "plan"; title: string; sub: string; done: number; total: number; next: string }
  | { kind: "list"; title: string; sub: string; rows: { n: string; d: string }[] }
  | { kind: "status"; title: string; sub: string; pill: string; tone: Tone; note: string };
/* One step of the visit. The photo fills the view's flowRatio, so each source has that shape. */
export type FlowStep = { step: string; t: string; d: string; img: string; alt: string; pos?: string; ui: FlowUi; go: [number, number]; more: string };

export type View = {
  id: ViewId;
  kind: "type" | "specialty" | "role";
  label: string;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  headline: string;
  line: string;
  chips: string[];
  photo: { src: string; alt: string; pos?: string; ratio?: string };
  /* the real Today card laid over the hero photo (new layout) */
  heroCard?: { title: string; sub: string; rows: { t: string; n: string; s: string; st: string; tone: Tone }[] };
  icons: IconName[];
  theme: SampleTheme;
  singleProvider?: boolean;
  outcomesTitle: string;
  /* the visit as one stepper */
  flow: FlowStep[];
  flowRatio?: string;
  /* the three real screens in the closing banner */
  collage: [ScreenKey, ScreenKey, ScreenKey];
  explorer: { title: string; line: string; groups: Group[] };
  beside?: { title: string; line: string; lists?: { title: string; items: string[] }[] };
  accessPanel?: { title: string; line: string; items?: string[] };
  qaTitle: string;
  qaLine?: string;
  qa: { q: string; a: string }[];
  next: { title: string; cards: { label: string; line?: string; to: ViewId }[] };
  closing: { title: string; line: string };
};

const P = (n: string) => `/healthcare/hn/${n}.webp`;
const PICK = "Pick a solution, then a feature, and the screen changes with it.";

export const VIEWS: Partial<Record<ViewId, View>> = {
  dental: {
    id: "dental", kind: "specialty", label: "Dental",
    metaTitle: "EVOQ for dental clinics | Dental care, from the check up to the recall",
    metaDescription: "EVOQ Healthcare offers online booking with your dentists, treatment plans on the patient record and a list of patients due back. Draft for approval.",
    eyebrow: "Dental clinics",
    headline: "Dental care, from the check up to the recall.",
    line: "EVOQ Healthcare offers online booking with your dentists, treatment plans on the patient record and a list of patients due back.",
    chips: ["Booking page: your dentists, services and rules", "Recall agent: patients due back, listed for review"],
    photo: { src: P("dn-hero"), alt: "A dentist talking with a patient seated in the dental chair", ratio: "4/3" },
    heroCard: { title: "Today", sub: "20 appointments, 3 waiting", rows: [
      { t: "10:00", n: "Sarah Johnson", s: "Crown preparation · Dr. Patel", st: "Waiting 12 min", tone: "wait" },
      { t: "10:00", n: "David Wilson", s: "Hygiene visit · Dr. Mehta", st: "In visit", tone: "visit" },
      { t: "10:45", n: "Priya Menon", s: "Treatment review · Dr. Patel", st: "Arrived", tone: "arr" },
      { t: "11:00", n: "Marcus Lee", s: "Check up · Dr. Rao", st: "Scheduled", tone: "sch" },
    ] },
    icons: ["tooth", "mirror", "calendar"],
    theme: "dental",
    collage: ["today", "booking", "agents"],
    flowRatio: "3/2",
    outcomesTitle: "How a dental visit runs in EVOQ.",
    flow: [
      { step: "Booking", t: "Online booking with a dentist", d: "Patients pick a check up or consultation from your booking page, and the visit lands in the Calendar.",
        img: P("dn-booking"), alt: "A woman on a sofa booking an appointment on her phone",
        ui: { kind: "slots", title: "Check up", sub: "Dr. Patel", day: "Tue, Oct 13", slots: ["09:30", "10:30", "11:15", "14:00"], on: 1 },
        go: [2, 0], more: "Online booking in the features" },
      { step: "Check up", t: "Visit notes on the patient record", d: "The dentist examines the patient and records notes, and the notes stay on the patient record.",
        img: P("dn-checkup"), alt: "A dentist examining a smiling patient in the chair",
        ui: { kind: "status", title: "Check up", sub: "Sarah Johnson, Dr. Patel", pill: "In visit", tone: "visit", note: "Notes are added to the patient record." },
        go: [0, 2], more: "The patient record in the features" },
      { step: "Treatment plan", t: "Treatment plans in view", d: "The patient record shows the plan the dentist proposed and which steps are done.",
        img: P("dn-plan"), alt: "A dentist showing a patient her treatment on a screen", pos: "50% 72%",
        ui: { kind: "plan", title: "Treatment plan", sub: "Sarah Johnson", done: 3, total: 6, next: "Next step scheduled" },
        go: [0, 2], more: "The patient record in the features" },
      { step: "Check out", t: "Check out at the front desk", d: "The front desk checks the patient out and records the payment on the invoice.",
        img: P("dn-checkout"), alt: "A patient at the front desk after a visit",
        ui: { kind: "status", title: "Invoice", sub: "Sarah Johnson", pill: "Partially paid", tone: "wait", note: "The payment is recorded at check out." },
        go: [2, 1], more: "Billing in the features" },
      { step: "Recall", t: "Patients due back, listed", d: "Follow ups carry a due date and an owner. The Recall agent lists patients due back for your team to review, and the clinic invites them through its own email or SMS provider.",
        img: P("dn-recall"), alt: "A staff member on the phone at a desk with two screens",
        ui: { kind: "list", title: "Recall agent", sub: "Patients due back, for review", rows: [{ n: "Anita Shah", d: "Check up, due Oct 3" }, { n: "Michael Thomas", d: "Hygiene visit, due Oct 9" }] },
        go: [1, 0], more: "The recall list in the features" },
    ],
    explorer: {
      title: "The features dental clinics use, by solution.", line: PICK,
      groups: [
        { solution: "Practice Operations", mark: "begin", chips: ["Calendar: double bookings flagged", "Treatment plan: 3 of 6 steps done"], features: [
          { name: "Calendar", line: "Day, week and month views by provider and room, with double bookings flagged.", screen: "calendar" },
          { name: "Today", line: "Arrivals, who is waiting and who is next, with shortcuts for check in and check out.", screen: "today" },
          { name: "Patient record", line: "The treatment plan, notes, consent and history sit together.", screen: "record" },
        ] },
        { solution: "Patient Engagement", mark: "begin", chips: ["Recall agent: patients due back, for review", "Campaign: eligibility checked before scheduling"], features: [
          { name: "Recall list", line: "The Recall agent lists patients due back, and your team reviews the list.", screen: "agents" },
          { name: "Campaigns", line: "Email and SMS campaigns by audience, with eligibility checked before you schedule, sent through your own email or SMS provider.", screen: "campaigns" },
          { name: "Campaign audience", line: "The audience shows who agreed to hear from you and who is left out.", screen: "audience" },
        ] },
        { solution: "Patient Access & Payments", chips: ["Booking page: dentists, services and rules", "Invoice: partially paid"], features: [
          { name: "Online booking", line: "A booking page with your dentists, services and rules, which can sit on your website.", screen: "booking" },
          { name: "Billing", line: "Invoices with payments recorded and balances, with online payments added on top.", screen: "billing" },
        ] },
        { solution: "Patient Relationships", chips: ["Follow up: recall, due Thursday", "Enquiry source: website form"], features: [
          { name: "Enquiries", line: "Enquiries carry a source, a status and an owner.", screen: "enquiries" },
          { name: "Follow ups", line: "Recall, review and other types, with a due date and an owner. Overdue ones show in Needs attention.", screen: "followups" },
          { name: "Referrals", line: "A patient referral is recorded with its source and next step.", screen: "flow" },
        ] },
        { solution: "Growth and Insights", chips: ["Enquiry to appointment, by source", "A note under the figure"], features: [
          { name: "Analytics", line: "Reports with a note under the figure on how it is worked out.", screen: "analytics" },
          { name: "Marketing Insights", line: "Which sources send enquiries and how many become appointments.", screen: "conversion" },
        ] },
      ],
    },
    beside: {
      title: "Beside the systems you already use.",
      line: "EVOQ covers the front desk, the schedule, patient relationships and reports. Clinical tools such as charting and imaging stay in the dental system you use today, and EVOQ works beside it.",
      lists: [
        { title: "In EVOQ", items: ["Check in and check out at the front desk", "Calendar by dentist and room", "Booking page on your website", "Patient record with treatment plan steps", "Recall list for your team to review", "Campaigns through your own email or SMS provider", "Reports"] },
        { title: "Stays in your dental system", items: ["Charting", "Imaging"] },
      ],
    },
    qaTitle: "Questions from dental clinics.",
    qaLine: "Short answers on booking, recall, reminders and your dental system.",
    qa: [
      { q: "Can patients book with a dentist online?", a: "Yes. A booking page lists your services, providers and rules, and it can sit on your website. Bookings appear in the Calendar." },
      { q: "How are patients due back found?", a: "Follow ups include a recall type with a due date and an owner, and the Recall agent lists patients due back for your team to review." },
      { q: "Does EVOQ send appointment reminders?", a: "Through your own email or SMS provider, once it is connected. EVOQ plans the messages and shows who agreed to hear from you." },
      { q: "Does EVOQ replace our dental system?", a: "No. It works beside it, exchanging health information through standards such as HL7 and FHIR. The EVOQ team confirms what applies in your country." },
    ],
    next: { title: "Explore other clinics and roles.", cards: [
      { label: "Solo practice", line: "The day and the booking page", to: "solo" },
      { label: "Small clinic", line: "Enquiries and follow ups", to: "small" },
      { label: "Group practice", line: "Locations and permissions", to: "group" },
      { label: "Front desk", line: "Check in and check out", to: "front-desk" },
    ] },
    closing: { title: "Show us how your dental clinic runs today.", line: "Tell us how patients book, how treatment plans run and how you call patients back, and we will walk through EVOQ Healthcare with that in mind." },
  },

  solo: {
    id: "solo", kind: "type", label: "Solo practice",
    metaTitle: "EVOQ for solo practices | A calendar, a booking page and follow ups",
    metaDescription: "Start with the day: appointments, who is waiting and who is next. Enquiries, campaigns and reports can be added when you want them. Draft for approval.",
    eyebrow: "Solo practice",
    headline: "A calendar, a booking page and follow ups, built for a solo practitioner.",
    line: "Start with the day: appointments, who is waiting and who is next. Enquiries, campaigns and reports can be added when you want them.",
    chips: ["Today: appointments, who is waiting, who is next", "Booking page: your services and rules"],
    photo: { src: P("clinic-general"), alt: "A practitioner at a desk with a patient in a bright consultation room", ratio: "16/9" },
    heroCard: { title: "Today", sub: "8 appointments, 2 waiting", rows: [
      { t: "09:00", n: "Daniel Cooper", s: "Follow up · Dr. Patel", st: "Completed", tone: "arr" },
      { t: "10:00", n: "Sarah Johnson", s: "Consultation · Dr. Patel", st: "Waiting 12 min", tone: "wait" },
      { t: "10:45", n: "Priya Menon", s: "Treatment review · Dr. Patel", st: "Arrived", tone: "arr" },
      { t: "11:30", n: "Marcus Lee", s: "Consultation · Dr. Patel", st: "Scheduled", tone: "sch" },
    ] },
    icons: ["person", "calendar", "receipt"],
    theme: "solo", singleProvider: true,
    collage: ["today", "calendar", "booking"],
    flowRatio: "16/9",
    outcomesTitle: "How your day runs in EVOQ.",
    flow: [
      { step: "Booking", t: "Bookings from your website", d: "Patients pick an open slot on your booking page, and the times follow your working hours, days off and buffers between visits.",
        img: P("sl-book"), alt: "A woman on a sofa looking at an appointment on her phone",
        ui: { kind: "slots", title: "Consultation", sub: "Dr. Patel", day: "Tue, Oct 13", slots: ["09:00", "10:30", "14:00", "15:30"], on: 1 },
        go: [1, 0], more: "Online booking in the features" },
      { step: "Today", t: "Your day on Today", d: "The appointments, who has arrived, who is waiting and who is next are listed in one place.",
        img: P("sl-today"), alt: "A doctor at a desk with a patient seated across from her",
        ui: { kind: "list", title: "Today", sub: "2 waiting", rows: [{ n: "Sarah Johnson", d: "Waiting 12 min" }, { n: "Michael Thomas", d: "Waiting 5 min" }] },
        go: [0, 0], more: "Today in the features" },
      { step: "Visit", t: "Notes inside the visit", d: "Notes are written inside the visit and stay on the patient record, with consent and history.",
        img: P("out-solo-3"), alt: "A clinician writing notes on a clipboard during a visit",
        ui: { kind: "status", title: "Visit", sub: "Sarah Johnson, Dr. Patel", pill: "In visit", tone: "visit", note: "Notes stay on the patient record." },
        go: [0, 2], more: "The patient record in the features" },
      { step: "Billing", t: "Invoices with payments recorded", d: "An invoice records the payment and shows the balance.",
        img: P("sl-pay"), alt: "A woman holding a card and a phone",
        ui: { kind: "status", title: "Invoice", sub: "Sarah Johnson", pill: "Paid", tone: "arr", note: "The payment is recorded on the invoice." },
        go: [1, 1], more: "Billing in the features" },
      { step: "Follow up", t: "Overdue work in view", d: "Overdue follow ups and cancellations show in Needs attention, each with a type and a due date.",
        img: P("sl-call"), alt: "A doctor on the phone at her desk",
        ui: { kind: "list", title: "Needs attention", sub: "On Today", rows: [{ n: "Anita Shah", d: "Follow up overdue, Oct 3" }, { n: "Rahul Verma", d: "No show recorded, 9:45 AM" }] },
        go: [2, 1], more: "Follow ups in the features" },
    ],
    explorer: {
      title: "The features a solo practice uses, by solution.", line: PICK,
      groups: [
        { solution: "Practice Operations", mark: "begin", chips: ["Today: who is waiting", "Calendar: day, week and month"], features: [
          { name: "Today", line: "The day's appointments, who has arrived, who is waiting and who is next. Needs attention lists overdue follow ups and cancellations.", screen: "today" },
          { name: "Calendar", line: "Day, week and month views of your schedule.", screen: "calendar" },
          { name: "Patient record", line: "Notes are written inside the visit and stay on the record, with consent and history.", screen: "record" },
        ] },
        { solution: "Patient Access & Payments", mark: "begin", chips: ["Booking page: services and rules", "Invoice: paid"], features: [
          { name: "Online booking", line: "A booking page with your services and rules, which can sit on your website.", screen: "booking" },
          { name: "Billing", line: "Invoices with payments recorded and balances.", screen: "billing" },
        ] },
        { solution: "Patient Relationships", mark: "later", chips: ["Enquiry source: website form", "Follow up: due Thursday"], features: [
          { name: "Enquiries", line: "Enquiries carry a source, a status and an owner.", screen: "enquiries" },
          { name: "Follow ups", line: "A type and a due date for follow ups, with overdue ones in Needs attention.", screen: "followups" },
        ] },
        { solution: "Patient Engagement", mark: "later", chips: ["Campaign: eligibility checked before scheduling"], features: [
          { name: "Campaigns", line: "Email and SMS campaigns by audience, sent through your own email or SMS provider, with eligibility checked before you schedule.", screen: "campaigns" },
        ] },
        { solution: "Growth and Insights", mark: "later", chips: ["A note under the figure"], features: [
          { name: "Analytics", line: "Reports with a note under the figure on how it is worked out.", screen: "analytics" },
        ] },
      ],
    },
    qaTitle: "Questions from solo practices.",
    qaLine: "Short answers on staff, booking, follow ups and adding more later.",
    qa: [
      { q: "Do I need staff to use EVOQ?", a: "No. You use it as the Owner, with full access, and you can add colleagues later." },
      { q: "Can patients book without calling me?", a: "Yes. Patients pick an open slot on your booking page, and the times follow your working hours, days off and buffers between visits." },
      { q: "How do I keep track of who needs a follow up?", a: "Follow ups list who is due, with a type and a due date. Overdue ones appear in Needs attention." },
      { q: "Can I add more later?", a: "Yes. The solutions work together or separately, so enquiries, campaigns and reports can be added when you want them." },
    ],
    next: { title: "Explore other practice types and specialties.", cards: [
      { label: "New clinic", line: "About to open", to: "new" },
      { label: "Small clinic", line: "Enquiries and follow ups", to: "small" },
      { label: "Group practice", line: "Locations and permissions", to: "group" },
      { label: "Dental", line: "Check ups, treatment plans, recalls", to: "dental" },
    ] },
    closing: { title: "Show us how your practice runs today.", line: "Tell us how you manage the day on your own, and we will walk through EVOQ Healthcare with that in mind." },
  },

  "front-desk": {
    id: "front-desk", kind: "role", label: "Front desk",
    metaTitle: "EVOQ for the front desk | Check in, call patients and check out",
    metaDescription: "In EVOQ Healthcare your front desk works from the day's flow, the schedule and the follow up list, with access set by role. Draft for approval.",
    eyebrow: "For the front desk",
    headline: "Check in, call patients and check out from Today.",
    line: "In EVOQ Healthcare your front desk works from the day's flow, the schedule and the follow up list, with access set by role.",
    chips: ["Waiting: patients with their wait time", "Shortcuts: walk in, new patient, check in, call patient and check out"],
    photo: { src: P("out-fd-2"), alt: "Two clinicians reviewing a sheet at a reception counter, with a receptionist behind", ratio: "3/2" },
    heroCard: { title: "Today", sub: "20 appointments, 3 waiting", rows: [
      { t: "10:00", n: "Sarah Johnson", s: "Consultation · Dr. Patel", st: "Waiting 12 min", tone: "wait" },
      { t: "10:15", n: "Michael Thomas", s: "Follow up · Dr. Rao", st: "Waiting 5 min", tone: "wait" },
      { t: "10:45", n: "Priya Menon", s: "Treatment review · Dr. Patel", st: "Arrived", tone: "arr" },
      { t: "11:00", n: "Marcus Lee", s: "Consultation · Dr. Rao", st: "Scheduled", tone: "sch" },
    ] },
    icons: ["users", "calendar", "tick"],
    theme: "default",
    collage: ["today", "calendar", "followups"],
    flowRatio: "3/2",
    outcomesTitle: "How a visit runs at your front desk.",
    flow: [
      { step: "Booking", t: "Bookings land in the Calendar", d: "Bookings from your website appear in the Calendar and in Patients, like any other appointment.",
        img: P("fd-book"), alt: "A staff member at a desk with a laptop and a phone",
        ui: { kind: "status", title: "New booking", sub: "Marcus Lee, Dr. Rao", pill: "Scheduled", tone: "sch", note: "It appears in the Calendar and in Patients." },
        go: [1, 0], more: "Online booking in the features" },
      { step: "Check in", t: "Arrivals checked in on Today", d: "Walk ins and arrivals are checked in from the shortcuts on Today, where new patients are added too.",
        img: P("out-fd-1"), alt: "A patient with a tablet in a reception area",
        ui: { kind: "status", title: "Check in", sub: "Priya Menon, Dr. Patel", pill: "Arrived", tone: "arr", note: "Checked in from Today." },
        go: [0, 0], more: "Today in the features" },
      { step: "Call", t: "Call waiting patients", d: "Waiting patients are listed with their wait time, and the call patient shortcut sits on Today.",
        img: P("out-fd-3"), alt: "A receptionist smiling at her desk",
        ui: { kind: "list", title: "Waiting", sub: "On Today", rows: [{ n: "Sarah Johnson", d: "Waiting 12 min" }, { n: "Michael Thomas", d: "Waiting 5 min" }] },
        go: [0, 0], more: "Today in the features" },
      { step: "Check out", t: "Completed visits checked out", d: "When the visit is done, the patient is checked out from Today.",
        img: P("fd-pay"), alt: "A patient at a reception counter with a card terminal",
        ui: { kind: "status", title: "Check out", sub: "David Wilson, Dr. Mehta", pill: "Completed", tone: "arr", note: "Checked out from Today." },
        go: [0, 0], more: "Today in the features" },
      { step: "Follow up", t: "Follow ups with an owner", d: "A follow up has a due date and an owner. Whoever owns it can open the patient, schedule an appointment or mark it complete.",
        img: P("fd-call"), alt: "A staff member on a desk phone",
        ui: { kind: "list", title: "Follow ups", sub: "Due this week", rows: [{ n: "Anita Shah", d: "Recall, due Thursday" }, { n: "Michael Thomas", d: "Review, due today" }] },
        go: [2, 0], more: "Follow ups in the features" },
    ],
    explorer: {
      title: "The features at the desk, by solution.", line: PICK,
      groups: [
        { solution: "Practice Operations", chips: ["Waiting: patients with their wait time", "Check in and check out shortcuts"], features: [
          { name: "Today", line: "Appointments, who has arrived and who is waiting, with shortcuts for walk in, new patient, check in, call patient and check out.", screen: "today" },
          { name: "Calendar", line: "Day, week and month views, with new appointments booked from it.", screen: "calendar" },
          { name: "Patients", line: "Search a patient and open the record.", screen: "record" },
        ] },
        { solution: "Patient Access & Payments", chips: ["Bookings appear in the Calendar and in Patients"], features: [
          { name: "Online booking", line: "Bookings from your website appear in the Calendar and in Patients.", screen: "booking" },
        ] },
        { solution: "Patient Relationships", chips: ["Follow up: due Thursday"], features: [
          { name: "Follow ups", line: "Follow ups carry a due date and an owner. Whoever owns a follow up can open the patient, schedule an appointment or mark it complete.", screen: "followups" },
        ] },
      ],
    },
    accessPanel: {
      title: "What your front desk can access.",
      line: "Owners set who can see what in Roles and permissions.",
      items: ["Patient data", "Clinical notes", "Photos", "Financials", "Refunds", "Inventory", "Reports", "Exports", "Settings", "AI actions", "Enquiries", "Bookings", "Campaigns"],
    },
    qaTitle: "Questions about the front desk.",
    qaLine: "Short answers on Today, access, bookings and follow ups.",
    qa: [
      { q: "What does my front desk see first?", a: "Today: the day's appointments, who has arrived and who is waiting, with shortcuts for walk in, new patient, check in, call patient and check out." },
      { q: "Can I limit what front desk staff see?", a: "Yes. Roles and permissions control access to patient data, clinical notes, photos, financials, refunds, reports and more. Settings changes are written to an audit log." },
      { q: "Do online bookings show on the front desk calendar?", a: "Yes. Bookings appear in the Calendar and in Patients like any other appointment." },
      { q: "Who follows up with patients?", a: "A follow up is assigned to a team member with a due date. Whoever owns it can open the patient, schedule an appointment or mark it complete." },
    ],
    next: { title: "Explore other roles.", cards: [
      { label: "Practice manager", to: "practice-manager" },
      { label: "Provider", to: "provider" },
      { label: "Owner", to: "owner" },
      { label: "Marketing", to: "marketing" },
    ] },
    closing: { title: "Show us how your front desk runs today.", line: "Tell us how patients arrive, wait and leave, and we will walk through Today with that in mind." },
  },
};

/* The "Who it's for" panel. Views without content yet are listed but not linked (built: false). */
export type PanelItem = { id: ViewId; label: string; line?: string; icon?: IconName; face?: string };
export const PANEL: { title: string; items: PanelItem[] }[] = [
  { title: "By practice type", items: [
    { id: "new", label: "New clinics", line: "About to open", icon: "door" as IconName },
    { id: "solo", label: "Solo practice", line: "One practitioner", icon: "person" },
    { id: "small", label: "Small clinic", line: "A small team", icon: "users" },
    { id: "group", label: "Group practice", line: "Several locations", icon: "chart" },
  ] },
  { title: "By specialty", items: [
    { id: "dental", label: "Dental", icon: "tooth" },
    { id: "aesthetics", label: "Aesthetics and wellness", icon: "heart" },
    { id: "dermatology", label: "Dermatology", icon: "mirror" },
    { id: "physiotherapy", label: "Physiotherapy", icon: "refresh" },
    { id: "general", label: "General", icon: "heart" },
    { id: "multi-specialty", label: "Multi specialty", icon: "users" },
    { id: "more-specialties", label: "More specialties", icon: "message" },
  ] },
  { title: "By role", items: [
    { id: "owner", label: "Owner", face: "priya" },
    { id: "practice-manager", label: "Practice manager", face: "rohan" },
    { id: "provider", label: "Provider", face: "james" },
    { id: "front-desk", label: "Front desk", face: "emily" },
    { id: "marketing", label: "Marketing", face: "olivia" },
  ] },
];

/* The photograph on a "next" card is the target view's own picture, so each view keeps one face wherever it appears. */
export const CARD_IMG: Partial<Record<ViewId, { src: string; alt: string; tall?: boolean; wide?: { src: string; alt: string } }>> = {
  solo: { src: P("clinic-general"), alt: "A practitioner at a desk with a patient" },
  dental: { src: P("dn-hero"), alt: "A dentist talking with a patient in the chair" },
  "front-desk": { src: P("card-frontdesk"), alt: "A receptionist at the clinic desk", tall: true },
  small: { src: P("card-small"), alt: "Two clinicians from one small team", tall: true, wide: { src: P("out-fd-2"), alt: "Two clinicians reviewing a sheet at a reception counter" } },
  group: { src: P("card-group"), alt: "Practice managers meeting over laptops" },
  new: { src: P("next-new"), alt: "A new treatment room with a desk and chairs" },
  "practice-manager": { src: P("next-manager"), alt: "Two clinicians looking at a tablet" },
  provider: { src: P("next-provider"), alt: "A clinician talking with a patient" },
  owner: { src: P("next-owner"), alt: "A clinic owner at a desk with a laptop" },
  marketing: { src: P("next-marketing"), alt: "A clinician working at a laptop" },
};

export const isBuilt = (id: ViewId) => id === "overview" || Boolean(VIEWS[id]);

export function resolveView(v: string | null | undefined): ViewId {
  if (!v) return "overview";
  const id = v as ViewId;
  return isBuilt(id) ? id : "overview";
}

/* Old links such as ?type=dental&size=solo&role=owner open the matching new view. */
export function legacyView(q: { type?: string; size?: string; role?: string }): ViewId | null {
  const t: Record<string, ViewId> = { dental: "dental", aesthetics: "aesthetics", dermatology: "dermatology", physiotherapy: "physiotherapy", multi: "multi-specialty", general: "general" };
  if (q.type && t[q.type]) return t[q.type];
  if (q.size && ["solo", "small", "group"].includes(q.size)) return q.size as ViewId;
  if (q.role) return ({ owner: "owner", manager: "practice-manager", provider: "provider", frontdesk: "front-desk", marketing: "marketing" } as Record<string, ViewId>)[q.role] ?? null;
  return null;
}
