import { FEAT, PICK, P, S, grp, type FeatKey, type FlowStep, type FlowUi, type Group, type HeroCard, type Tone, type View, type ViewId } from "./hnClinicsKit";
import type { IconName } from "./HnIcons";
import type { SampleTheme } from "./hnSampleTheme";

/* The other 13 views of the Clinics page (docs/healthcare-clinics-remaining-views-plan.md, approved). The three pilots are in hnClinicsViews.ts.
   Every line was checked against the voice rules and the logic review; every claim names the app screen behind it. A step names the feature it
   opens (open: key), and the builder finds that feature's place in the explorer, so the two never drift apart. */

const NEXT: Partial<Record<ViewId, { label: string; line: string }>> = {
  new: { label: "New clinic", line: "About to open" },
  solo: { label: "Solo practice", line: "The day and the booking page" },
  small: { label: "Small clinic", line: "Enquiries and follow ups" },
  group: { label: "Group practice", line: "Locations and permissions" },
  dental: { label: "Dental", line: "Check ups, treatment plans, recalls" },
  aesthetics: { label: "Aesthetics and wellness", line: "Consent, photos and follow ups" },
  dermatology: { label: "Dermatology", line: "Photos, notes and reviews" },
  physiotherapy: { label: "Physiotherapy", line: "Sessions, notes and missed appointments" },
  general: { label: "General", line: "Enquiries, appointments and follow ups" },
  "multi-specialty": { label: "Multi specialty", line: "Providers, services and referrals" },
  "more-specialties": { label: "More specialties", line: "Eye care, ENT and more" },
  owner: { label: "Owner", line: "Reports, billing and access" },
  "practice-manager": { label: "Practice manager", line: "Needs attention and enquiries" },
  provider: { label: "Provider", line: "Visits, notes and follow ups" },
  "front-desk": { label: "Front desk", line: "Check in and check out" },
  marketing: { label: "Marketing", line: "Sources and campaigns" },
};

type StepIn = { step: string; t: string; d: string; img: string; alt: string; pos?: string; ui: FlowUi; open: FeatKey };

function flowOf(id: string, groups: Group[], steps: StepIn[]): FlowStep[] {
  return steps.map(({ open, ...s }) => {
    const want = FEAT[open];
    for (let gi = 0; gi < groups.length; gi++) {
      const fi = groups[gi].features.findIndex((f) => f.name === want.name && f.screen === want.screen);
      if (fi >= 0) return { ...s, go: [gi, fi] as [number, number], more: `${want.name} in the features` };
    }
    throw new Error(`View ${id}: step "${s.step}" opens ${want.name}, which is not in its explorer`);
  });
}

type Spec = {
  id: ViewId; kind: View["kind"]; label: string; meta: string; eyebrow: string; headline: string; line: string;
  photo: View["photo"]; heroCard: HeroCard; icons: IconName[]; theme: SampleTheme; singleProvider?: boolean;
  flowTitle: string; flowRatio: string; collage: View["collage"];
  exTitle: string; groups: Group[]; steps: StepIn[];
  accessPanel?: View["accessPanel"]; specialties?: string[];
  qaTitle: string; qaLine: string; qa: [string, string][];
  next: ViewId[]; closeTitle: string; closeLine: string;
};

function make(s: Spec): View {
  return {
    id: s.id, kind: s.kind, label: s.label,
    metaTitle: `EVOQ for ${s.meta} | ${s.headline}`,
    metaDescription: `${s.line} Draft for approval.`,
    eyebrow: s.eyebrow, headline: s.headline, line: s.line, chips: [],
    photo: s.photo, heroCard: s.heroCard, specialties: s.specialties, icons: s.icons, theme: s.theme, singleProvider: s.singleProvider,
    outcomesTitle: s.flowTitle, flow: flowOf(s.id, s.groups, s.steps), flowRatio: s.flowRatio, collage: s.collage,
    explorer: { title: s.exTitle, line: PICK, groups: s.groups },
    accessPanel: s.accessPanel,
    qaTitle: s.qaTitle, qaLine: s.qaLine, qa: s.qa.map(([q, a]) => ({ q, a })),
    next: { title: s.kind === "role" ? "Explore other roles." : s.kind === "type" ? "Explore other practice types and specialties." : "Explore other clinics and roles.", cards: s.next.map((to) => ({ ...NEXT[to]!, to })) },
    closing: { title: s.closeTitle, line: s.closeLine },
  };
}

/* ---------- small pieces ---------- */
const slots = (title: string, sub: string, day: string): FlowUi => ({ kind: "slots", title, sub, day, slots: ["09:00", "10:30", "14:00", "15:30"], on: 1 });
const status = (title: string, sub: string, pill: string, tone: Tone, note: string): FlowUi => ({ kind: "status", title, sub, pill, tone, note });
const list = (title: string, sub: string, rows: [string, string][]): FlowUi => ({ kind: "list", title, sub, rows: rows.map(([n, d]) => ({ n, d })) });
const row = (t: string, n: string, s: string, st: string, tone: Tone) => ({ t, n, s, st, tone });

const TODAY_WAIT = list("Today", "2 waiting", [["Sarah Johnson", "Waiting 12 min"], ["Michael Thomas", "Waiting 5 min"]]);
const INVOICE_PAID = status("Invoice", "Sarah Johnson", "Paid", "arr", "The payment is recorded on the invoice.");
const INVOICE_PART = status("Invoice", "Sarah Johnson", "Partially paid", "wait", "The balance shows on the invoice.");
const FOLLOWS = list("Follow ups", "Due this week", [["Anita Shah", "Recall, due Thursday"], ["Michael Thomas", "Review, due today"]]);
const VISIT = (who: string) => status("Visit", who, "In visit", "visit", "Notes stay on the patient record.");
const AUDIENCE = status("Campaign audience", "Autumn reminder", "Eligible", "arr", "7 eligible, 14 left out.");
const ANALYTICS = (sub: string, pill: string) => status("Analytics", sub, pill, "visit", "A note under the figure explains how it is worked out.");

const CH = {
  ops: ["Today: who is waiting, who is next", "Calendar: day, week and month"],
  access: ["Booking page: services and rules", "Invoice: partially paid"],
  rel: ["Enquiry source: website form", "Follow up: due Thursday"],
  eng: ["Recall agent: patients due back, for review", "Campaign: eligibility checked before scheduling"],
  growth: ["Enquiry to appointment, by source", "A note under the figure"],
};

const MORE: View[] = [
  /* ===== 1. New clinics ===== */
  make({
    id: "new", kind: "type", label: "New clinics", meta: "new clinics", eyebrow: "New clinics",
    headline: "Set up the clinic, open the booking page and fill the first schedule.",
    line: "EVOQ Healthcare covers the practice profile, services and working hours, then the appointments and invoices that follow.",
    photo: { src: P("next-new"), alt: "A new treatment room with a desk, chairs and a treatment table", ratio: "3/2" },
    heroCard: { title: "Today", sub: "Opening day, 6 appointments", rows: [
      row("09:00", "Marcus Lee", "Consultation · Dr. Patel", "Scheduled", "sch"), row("09:30", "Priya Menon", "Consultation · Dr. Patel", "Arrived", "arr"),
      row("10:00", "Sarah Johnson", "Consultation · Dr. Rao", "Scheduled", "sch"), row("10:30", "David Wilson", "Consultation · Dr. Rao", "Scheduled", "sch"),
    ] },
    icons: ["door", "calendar", "receipt"], theme: "general", flowTitle: "From setup to the first invoice.", flowRatio: "3/2", collage: ["calendar", "booking", "billing"],
    exTitle: "The features a new clinic uses, by solution.",
    groups: [
      grp("Practice Operations", "begin", ["Roles: who sees what", CH.ops[1]], "calendar", "today", "roles"),
      grp("Patient Access & Payments", "begin", CH.access, "booking", "billing"),
      grp("Patient Relationships", "later", CH.rel, "enquiries", "followups"),
      grp("Patient Engagement", "later", [CH.eng[1]], "campaigns"),
      grp("Growth and Insights", "later", [CH.growth[1]], "analytics"),
    ],
    steps: [
      { step: "Setup", t: "Practice profile and roles", d: "Enter the practice profile and set who can see what in Roles and permissions. Owners have full access.", img: P("fd-book"), alt: "A staff member at a desk with a laptop and a phone", ui: status("Roles and permissions", "Settings", "Owner", "visit", "Owners have full access."), open: "roles" },
      { step: "Services", t: "Services and working hours", d: "List your services and set working hours, provider days and time off. The booking page offers times that follow them.", img: P("pl-planner"), alt: "An open monthly planner on a desk", ui: slots("Consultation", "Dr. Patel", "Mon, Oct 12"), open: "booking" },
      { step: "Booking page", t: "A booking page on your website", d: "Add the booking page to your website with its embed code, and patients pick an open slot.", img: S("hc-card-pe"), alt: "A woman looking at her phone at a desk with plants", ui: status("Online booking", "Booking page", "On", "arr", "Accept online bookings is switched on."), open: "booking" },
      { step: "First day", t: "Your first day on Today", d: "Today lists the day's appointments, who has arrived and who is waiting.", img: P("out-fd-1"), alt: "A patient with a tablet in a reception area", ui: TODAY_WAIT, open: "today" },
      { step: "Invoice", t: "Invoices from the first visit", d: "An invoice records the payment and shows the balance.", img: P("fd-pay"), alt: "A patient at a reception counter with a card terminal", ui: INVOICE_PAID, open: "billing" },
    ],
    qaTitle: "Questions about opening a clinic.", qaLine: "Short answers on setup, staff, the booking page and adding more later.",
    qa: [
      ["What do we set up first?", "The practice profile, who can see what in Roles and permissions, and your services and working hours. The booking page follows."],
      ["Do I need staff to start?", "No. You use EVOQ as the Owner with full access, and you add colleagues when they join."],
      ["How do patients find the booking page?", "You add it to your website with the embed code from Online booking."],
      ["Can we add more later?", "Yes. The solutions work together or separately, so enquiries, campaigns and reports can be added when you want them."],
    ],
    next: ["solo", "small", "group", "dental"],
    closeTitle: "Show us how your new clinic will run.", closeLine: "Tell us what you will offer and when you open, and we will walk through EVOQ Healthcare with that in mind.",
  }),

  /* ===== 2. Small clinic ===== */
  make({
    id: "small", kind: "type", label: "Small clinic", meta: "small clinics", eyebrow: "Small clinics",
    headline: "Shared work for a small clinic team.",
    line: "Enquiries get an owner and a status, follow ups get a due date, and campaigns go to patients who agreed to hear from you.",
    photo: { src: S("org-team"), alt: "Two clinic team members talking in a bright corridor", ratio: "3/2" },
    heroCard: { title: "Today", sub: "14 appointments, 2 waiting", rows: [
      row("10:00", "Sarah Johnson", "Consultation · Dr. Patel", "Waiting 12 min", "wait"), row("10:15", "Michael Thomas", "Follow up · Dr. Rao", "Waiting 5 min", "wait"),
      row("10:45", "Priya Menon", "Treatment review · Dr. Patel", "Arrived", "arr"), row("11:00", "Marcus Lee", "Consultation · Dr. Rao", "Scheduled", "sch"),
    ] },
    icons: ["users", "message", "bell"], theme: "general", flowTitle: "How your team works an enquiry in EVOQ.", flowRatio: "3/2", collage: ["enquiries", "followups", "campaigns"],
    exTitle: "The features a small clinic uses, by solution.",
    groups: [
      grp("Practice Operations", "begin", CH.ops, "today", "calendar", "record"),
      grp("Patient Relationships", "begin", CH.rel, "enquiries", "followups", "referrals"),
      grp("Patient Engagement", "later", CH.eng, "campaigns", "audience"),
      grp("Patient Access & Payments", "later", CH.access, "booking", "billing"),
      grp("Growth and Insights", "later", CH.growth, "analytics", "insights"),
    ],
    steps: [
      { step: "Enquiry", t: "Enquiries with an owner", d: "An enquiry arrives from your website, a phone call or a walk in, with a source, a status and an owner.", img: P("out-fd-3"), alt: "A receptionist smiling at her desk", ui: status("New enquiry", "Website form, owner Emily", "New", "sch", "Next step: make first contact, Oct 8."), open: "enquiries" },
      { step: "Booking", t: "Appointments from the board", d: "When the enquiry becomes an appointment, its status moves to Appointment booked.", img: S("hc-card-pm-2"), alt: "Two clinic staff at a reception counter with a tablet", ui: status("Enquiry", "Caleb Quinn", "Appointment booked", "arr", "The status moved from Contacted."), open: "enquiries" },
      { step: "Visit", t: "The visit on Today", d: "Today shows who has arrived and who is waiting.", img: P("out-solo-1"), alt: "A clinician holding a tablet beside a colleague", ui: TODAY_WAIT, open: "today" },
      { step: "Follow up", t: "Follow ups with a due date", d: "A follow up carries a type, a due date and an owner. Overdue ones show in Needs attention.", img: P("fd-call"), alt: "A staff member on a desk phone", ui: FOLLOWS, open: "followups" },
      { step: "Campaign", t: "Campaigns to patients who agreed", d: "Plan an email or SMS campaign for the audience that agreed to hear from you, and send it through your own provider.", img: P("pl-chart"), alt: "A hand with a stylus on a tablet beside printed charts", ui: AUDIENCE, open: "campaigns" },
    ],
    qaTitle: "Questions from small clinics.", qaLine: "Short answers on enquiries, owners, campaigns and growing the team.",
    qa: [
      ["Who sees an enquiry?", "Enquiries show a source, a status and an owner, and what a person sees depends on the role you give them."],
      ["Can my team share the follow ups?", "Yes. A follow up is assigned to a team member with a due date, and whoever owns it can open the patient, schedule an appointment or mark it complete."],
      ["Are campaigns sent from EVOQ?", "Through your own email or SMS provider, once it is connected. EVOQ plans the campaign and shows who agreed to hear from you."],
      ["Can we add more locations later?", "Yes. The app has location filters, and roles and permissions control who sees what."],
    ],
    next: ["new", "solo", "group", "aesthetics"],
    closeTitle: "Show us how your team runs today.", closeLine: "Tell us how enquiries arrive and who answers them, and we will walk through EVOQ Healthcare with that in mind.",
  }),

  /* ===== 3. Group practice ===== */
  make({
    id: "group", kind: "type", label: "Group practice", meta: "group practices", eyebrow: "Group practices",
    headline: "Locations, roles and reports for a group of clinics.",
    line: "Filter the schedule and the reports by location, and set what a role can see.",
    photo: { src: P("card-group"), alt: "Three practice managers meeting around a table with laptops", ratio: "3/2" },
    heroCard: { title: "Today", sub: "Downtown, 22 appointments, 4 waiting", rows: [
      row("10:00", "Sarah Johnson", "Consultation · Dr. Patel", "Waiting 12 min", "wait"), row("10:15", "Michael Thomas", "Follow up · Dr. Rao", "Waiting 5 min", "wait"),
      row("10:45", "Priya Menon", "Treatment review · Dr. Patel", "Arrived", "arr"), row("11:00", "Marcus Lee", "Consultation · Dr. Rao", "Scheduled", "sch"),
    ] },
    icons: ["chart", "users", "calendar"], theme: "general", flowTitle: "How a group works across locations in EVOQ.", flowRatio: "3/2", collage: ["analytics", "calendar", "roles"],
    exTitle: "The features a group practice uses, by solution.",
    groups: [
      grp("Growth and Insights", "begin", ["Analytics: by location", CH.growth[1]], "analytics", "insights"),
      grp("Practice Operations", "begin", ["Location filter: Downtown, Westside", "Roles: who sees what"], "locations", "calendarProviders", "today", "roles"),
      grp("Patient Relationships", "later", CH.rel, "enquiries", "followups"),
      grp("Patient Access & Payments", "later", CH.access, "booking", "billing"),
      grp("Patient Engagement", "later", [CH.eng[1]], "campaigns"),
    ],
    steps: [
      { step: "Locations", t: "Locations as a filter", d: "Filter the schedule and the reports by location.", img: P("pl-building"), alt: "A modern medical centre building under a blue sky", ui: status("Location", "Calendar and Analytics", "Downtown", "visit", "Switch to Westside from the filter."), open: "locations" },
      { step: "Schedules", t: "Provider schedules", d: "The Calendar shows the schedule by provider, so you see who is where.", img: P("pl-wallcal"), alt: "A person writing on a large wall calendar", ui: list("Calendar", "By provider", [["Dr. Patel", "Downtown"], ["Dr. Rao", "Westside"]]), open: "calendarProviders" },
      { step: "Roles", t: "Roles and permissions", d: "Choose what a role can see: patient data, notes, photos, financials, refunds and reports.", img: P("pl-pair"), alt: "Two colleagues looking at a laptop together", ui: list("Roles and permissions", "Settings", [["Emily Carter", "Front desk"], ["Olivia Bennett", "Marketing"]]), open: "roles" },
      { step: "Reports", t: "Reports by location", d: "Analytics covers the clinic, patients, acquisition, services, capacity and financials, with a note under the figure.", img: S("pm-insights"), alt: "A person looking at a report on a laptop", ui: ANALYTICS("Capacity", "Downtown"), open: "analytics" },
      { step: "Sources", t: "Where enquiries come from", d: "Marketing Insights compares sources, and how many enquiries become appointments.", img: P("next-marketing"), alt: "A clinician working at a laptop in an office", ui: status("Conversion by source", "Marketing Insights", "Campaign 57%", "arr", "Website form 15%, walk in 0%."), open: "insights" },
    ],
    qaTitle: "Questions from group practices.", qaLine: "Short answers on locations, roles, reports and what a group can add.",
    qa: [
      ["Can I look at a location on its own?", "Yes. The app has location filters for the schedule and the reports."],
      ["Who can see patient data?", "Roles and permissions control access to patient data, clinical notes, photos, financials, refunds, reports and more. Owners have full access."],
      ["Is there a record of settings changes?", "Yes. Settings changes are written to an audit log."],
      ["Can the marketing team work without patient records?", "Yes. The Marketing role has no access to patient and appointment records."],
    ],
    next: ["small", "multi-specialty", "owner", "practice-manager"],
    closeTitle: "Show us how your group runs today.", closeLine: "Tell us how many locations you run and who needs access to what, and we will walk through EVOQ Healthcare with that in mind.",
  }),

  /* ===== 4. Aesthetics and wellness ===== */
  make({
    id: "aesthetics", kind: "specialty", label: "Aesthetics and wellness", meta: "aesthetics and wellness clinics", eyebrow: "Aesthetics and wellness clinics",
    headline: "Consultations, consent and photos on the patient record.",
    line: "EVOQ Healthcare tracks an enquiry through the consultation, keeps signed consent on file and stores before and after photos.",
    photo: { src: P("clinic-aesthetics"), alt: "A practitioner talking with a client seated in a treatment chair", ratio: "3/2" },
    heroCard: { title: "Today", sub: "12 appointments, 2 waiting", rows: [
      row("10:00", "Sarah Johnson", "Injectable treatment · Dr. Patel", "Waiting 12 min", "wait"), row("10:15", "Michael Thomas", "Follow up · Dr. Rao", "Waiting 5 min", "wait"),
      row("10:45", "Priya Menon", "Treatment review · Dr. Patel", "Arrived", "arr"), row("11:00", "Marcus Lee", "Skin consultation · Dr. Rao", "Scheduled", "sch"),
    ] },
    icons: ["heart", "mirror", "calendar"], theme: "aesthetics", flowTitle: "How a treatment runs in EVOQ.", flowRatio: "3/2", collage: ["enquiries", "record", "campaigns"],
    exTitle: "The features aesthetics and wellness clinics use, by solution.",
    groups: [
      grp("Patient Relationships", "begin", CH.rel, "enquiries", "followups", "referrals"),
      grp("Patient Engagement", "begin", CH.eng, "campaigns", "audience", "recall"),
      grp("Practice Operations", "later", ["Consent: signed", "Photos: before and after"], "recordPhotos", "today", "calendar"),
      grp("Patient Access & Payments", "later", CH.access, "booking", "billing"),
      grp("Growth and Insights", "later", CH.growth, "insights", "analytics"),
    ],
    steps: [
      { step: "Enquiry", t: "Enquiries tracked to the consultation", d: "An enquiry carries a source, a status and an owner until the consultation is booked.", img: P("pl-hands"), alt: "Hands holding a phone", ui: status("Enquiry", "Maya Okafor, Skin consultation", "Contacted", "visit", "Next step: follow up on questions."), open: "enquiries" },
      { step: "Consultation", t: "A consultation on the booking page", d: "Patients pick a consultation from your booking page.", img: P("pl-consult"), alt: "A practitioner and a client at a table with a tablet, seen from above", ui: slots("Skin consultation", "Dr. Rao", "Tue, Oct 13"), open: "booking" },
      { step: "Consent", t: "Signed consent on file", d: "Documents and forms sit on the patient record, with signed consent on file.", img: P("pl-consent"), alt: "A person signing on a tablet", ui: status("Consent", "Sarah Johnson", "Signed", "arr", "Signed consent stays on the patient record."), open: "recordPhotos" },
      { step: "Treatment", t: "Before and after photos", d: "Photos stay on the patient record, with before and after compare.", img: S("care-aesthetics"), alt: "A smiling woman having a facial treatment", ui: status("Photos", "Sarah Johnson", "Before and after", "visit", "Compare is on the Photos tab."), open: "recordPhotos" },
      { step: "Follow up", t: "Post treatment follow ups", d: "A follow up carries a type, a due date and an owner, and patients due back are identified.", img: P("pl-smile"), alt: "A woman smiling on a phone call", ui: list("Follow ups", "Post treatment", [["Sarah Johnson", "Post treatment, due Oct 14"], ["Priya Menon", "Post treatment, due Oct 17"]]), open: "followups" },
    ],
    qaTitle: "Questions from aesthetics and wellness clinics.", qaLine: "Short answers on consent, photos, campaigns and follow ups.",
    qa: [
      ["Where is consent kept?", "On the patient record, with the documents and forms the patient signed."],
      ["Can I compare before and after photos?", "Yes. The patient record has a Photos tab with before and after compare."],
      ["Which patients get a campaign?", "Patients who agreed to marketing. EVOQ shows who is left out before you schedule."],
      ["How do I find patients due back?", "Follow ups carry a due date and an owner, and the Recall agent lists patients due back for your team to review."],
    ],
    next: ["dermatology", "physiotherapy", "general", "small"],
    closeTitle: "Show us how your clinic runs today.", closeLine: "Tell us how patients enquire, consent and come back, and we will walk through EVOQ Healthcare with that in mind.",
  }),

  /* ===== 5. Dermatology ===== */
  make({
    id: "dermatology", kind: "specialty", label: "Dermatology", meta: "dermatology clinics", eyebrow: "Dermatology clinics",
    headline: "Skin consultations, photos and review visits in order.",
    line: "The patient record holds photos and notes, and review visits carry a due date and an owner.",
    photo: { src: S("pm-tile-derm"), alt: "A dermatologist examining a patient's skin", ratio: "3/2" },
    heroCard: { title: "Today", sub: "10 appointments, 2 waiting", rows: [
      row("10:00", "Marcus Lee", "Skin consultation · Dr. Rao", "Scheduled", "sch"), row("10:15", "Michael Thomas", "Skin check · Dr. Rao", "Waiting 5 min", "wait"),
      row("10:45", "Priya Menon", "Treatment review · Dr. Rao", "Arrived", "arr"), row("11:30", "Anita Shah", "Review visit · Dr. Rao", "Scheduled", "sch"),
    ] },
    icons: ["mirror", "heart", "calendar"], theme: "derm", flowTitle: "How a skin patient is seen in EVOQ.", flowRatio: "3/2", collage: ["record", "followups", "calendar"],
    exTitle: "The features dermatology clinics use, by solution.",
    groups: [
      grp("Practice Operations", "begin", ["Photos: before and after", CH.ops[0]], "recordPhotos", "today", "calendar"),
      grp("Patient Engagement", "begin", CH.eng, "recall", "campaigns", "audience"),
      grp("Patient Access & Payments", "later", CH.access, "booking", "billing"),
      grp("Patient Relationships", "later", CH.rel, "followups", "enquiries"),
      grp("Growth and Insights", "later", [CH.growth[1]], "analytics"),
    ],
    steps: [
      { step: "Booking", t: "Consultations booked online", d: "Patients pick a consultation or a review from your booking page.", img: P("pl-hands"), alt: "Hands holding a phone", ui: slots("Skin consultation", "Dr. Rao", "Tue, Oct 13"), open: "booking" },
      { step: "Consultation", t: "Notes inside the visit", d: "Notes are written inside the visit and stay on the patient record.", img: P("pl-papers"), alt: "A clinician pointing at a document with a patient", ui: VISIT("Marcus Lee, Dr. Rao"), open: "recordPhotos" },
      { step: "Photos", t: "Photos on the record", d: "Photos stay on the patient record, with before and after compare.", img: P("clinic-dermatology"), alt: "A close up of a skin treatment on a woman's face", ui: status("Photos", "Marcus Lee", "Before and after", "visit", "Compare is on the Photos tab."), open: "recordPhotos" },
      { step: "Review", t: "Review visits with a due date", d: "A routine review carries a due date and an owner.", img: P("pl-explain"), alt: "A clinician explaining to a patient at a desk", ui: list("Follow ups", "Routine review", [["Anita Shah", "Routine review, due Oct 20"], ["Michael Thomas", "Routine review, due today"]]), open: "followups" },
      { step: "Recall", t: "Patients due back, listed", d: "The Recall agent lists patients due back, and your team reviews the list.", img: P("dn-recall"), alt: "A staff member on the phone at a desk with two screens", ui: list("Recall agent", "Patients due back, for review", [["Anita Shah", "Routine review, due Oct 3"], ["Michael Thomas", "Routine review, due Oct 9"]]), open: "recall" },
    ],
    qaTitle: "Questions from dermatology clinics.", qaLine: "Short answers on photos, review visits and recalls.",
    qa: [
      ["Where do photos live?", "On the patient record, in a Photos tab with before and after compare."],
      ["How are review visits tracked?", "Follow ups include a routine review type with a due date and an owner."],
      ["Does EVOQ read my photos?", "No. Photos are stored on the record for your clinicians, and nothing in EVOQ diagnoses or recommends treatment."],
      ["Can patients book a review online?", "Yes. A booking page lists your services, providers and rules, and it can sit on your website."],
    ],
    next: ["aesthetics", "general", "multi-specialty", "provider"],
    closeTitle: "Show us how your dermatology clinic runs today.", closeLine: "Tell us how consultations, photos and reviews work for you, and we will walk through EVOQ Healthcare with that in mind.",
  }),

  /* ===== 6. Physiotherapy ===== */
  make({
    id: "physiotherapy", kind: "specialty", label: "Physiotherapy", meta: "physiotherapy clinics", eyebrow: "Physiotherapy clinics",
    headline: "Assessments, sessions and reviews on the patient record.",
    line: "Notes and care history stay on the record, and missed appointments are listed for your team to review.",
    photo: { src: P("clinic-physio"), alt: "A physiotherapist treating a patient's shoulder", ratio: "3/2" },
    heroCard: { title: "Today", sub: "16 appointments, 3 waiting", rows: [
      row("09:30", "David Wilson", "Assessment · Dr. Mehta", "In visit", "visit"), row("10:00", "Daniel Cooper", "Physiotherapy session · Dr. Mehta", "Waiting 5 min", "wait"),
      row("10:45", "Henry Larsen", "Session · Dr. Mehta", "Arrived", "arr"), row("11:30", "Nina Frost", "Review session · Dr. Mehta", "Scheduled", "sch"),
    ] },
    icons: ["refresh", "calendar", "heart"], theme: "physio", flowTitle: "How a physiotherapy patient is treated in EVOQ.", flowRatio: "3/2", collage: ["calendar", "record", "followups"],
    exTitle: "The features physiotherapy clinics use, by solution.",
    groups: [
      grp("Practice Operations", "begin", CH.ops, "calendar", "today", "record"),
      grp("Patient Engagement", "begin", ["No show agent: missed appointments, for review", CH.eng[1]], "missed", "recall", "campaigns"),
      grp("Patient Access & Payments", "later", CH.access, "booking", "billing"),
      grp("Patient Relationships", "later", CH.rel, "followups", "enquiries"),
      grp("Growth and Insights", "later", [CH.growth[1]], "analytics"),
    ],
    steps: [
      { step: "Booking", t: "Assessments booked online", d: "Patients pick an assessment or a session from your booking page.", img: P("pl-cafe"), alt: "A woman looking at her phone outdoors", ui: slots("Assessment", "Dr. Mehta", "Tue, Oct 13"), open: "booking" },
      { step: "Assessment", t: "Notes inside the visit", d: "The assessment is written inside the visit and stays on the patient record.", img: P("pl-explain"), alt: "A clinician explaining to a patient at a desk", ui: VISIT("David Wilson, Dr. Mehta"), open: "record" },
      { step: "Sessions", t: "Sessions on the schedule", d: "The Calendar shows the sessions by provider.", img: S("pm-tile-physio"), alt: "A therapist guiding a patient through an exercise", ui: list("Calendar", "Today, Dr. Mehta", [["David Wilson", "Session, 10:00"], ["Daniel Cooper", "Session, 11:00"]]), open: "calendar" },
      { step: "Missed", t: "Missed appointments reviewed", d: "The No show agent lists missed appointments for your team to review.", img: P("pl-calendar"), alt: "A calendar with red pins on several dates", ui: status("No show agent", "For review", "1 no show", "wait", "Rahul Verma, 9:45 AM."), open: "missed" },
      { step: "Review", t: "Programmes tracked on the record", d: "Care history and the programme stay on the patient record, with a review follow up and a due date.", img: P("out-solo-1"), alt: "A clinician holding a tablet beside a colleague", ui: status("Care history", "David Wilson", "Review due", "wait", "The programme and notes stay on the record."), open: "record" },
    ],
    qaTitle: "Questions from physiotherapy clinics.", qaLine: "Short answers on sessions, programmes and missed appointments.",
    qa: [
      ["Can a programme be booked together?", "EVOQ tracks the programme on the patient record, and sessions are booked as appointments on your schedule."],
      ["How are missed appointments handled?", "The No show agent lists them for your team, and your team decides what happens next."],
      ["Where are session notes?", "Inside the visit, on the patient record, with the care history."],
      ["Can patients book online?", "Yes. A booking page lists your services, providers and rules, and it can sit on your website."],
    ],
    next: ["general", "aesthetics", "small", "provider"],
    closeTitle: "Show us how your physiotherapy clinic runs today.", closeLine: "Tell us how assessments, sessions and reviews run, and we will walk through EVOQ Healthcare with that in mind.",
  }),

  /* ===== 7. General clinic ===== */
  make({
    id: "general", kind: "specialty", label: "General", meta: "general clinics", eyebrow: "General clinics",
    headline: "Enquiries, appointments and follow ups for a general clinic.",
    line: "Enquiries get an owner, appointments are organized by provider, and patients due back are identified.",
    photo: { src: S("hc-header-circle"), alt: "A doctor talking with an older man seated on a sofa", ratio: "16/9" },
    heroCard: { title: "Today", sub: "18 appointments, 3 waiting", rows: [
      row("10:00", "Sarah Johnson", "Consultation · Dr. Patel", "Waiting 12 min", "wait"), row("10:15", "Michael Thomas", "Follow up · Dr. Rao", "Waiting 5 min", "wait"),
      row("10:45", "Priya Menon", "Review · Dr. Patel", "Arrived", "arr"), row("11:00", "Marcus Lee", "Consultation · Dr. Rao", "Scheduled", "sch"),
    ] },
    icons: ["heart", "calendar", "message"], theme: "general", flowTitle: "How a visit runs in EVOQ.", flowRatio: "16/9", collage: ["enquiries", "calendar", "followups"],
    exTitle: "The features general clinics use, by solution.",
    groups: [
      grp("Patient Relationships", "begin", CH.rel, "enquiries", "followups", "referrals"),
      grp("Practice Operations", "begin", CH.ops, "today", "calendarProviders", "record"),
      grp("Patient Access & Payments", "later", CH.access, "booking", "billing"),
      grp("Patient Engagement", "later", CH.eng, "recall", "campaigns"),
      grp("Growth and Insights", "later", CH.growth, "analytics", "insights"),
    ],
    steps: [
      { step: "Enquiry", t: "Enquiries with an owner", d: "An enquiry carries a source, a status and an owner.", img: P("out-solo-2"), alt: "A woman smiling on a phone call at home", ui: status("Enquiry", "Owen Reeves, General enquiry", "New", "sch", "Next step: make first contact, Oct 8."), open: "enquiries" },
      { step: "Booking", t: "Appointments by provider", d: "The Calendar shows the schedule by provider.", img: P("dn-booking"), alt: "A woman on a sofa looking at her phone", ui: slots("Consultation", "Dr. Patel", "Tue, Oct 13"), open: "calendarProviders" },
      { step: "Visit", t: "Consultations on Today", d: "Today lists who has arrived, who is waiting and who is next.", img: S("care-clinics-2"), alt: "A doctor with a patient at a desk", ui: TODAY_WAIT, open: "today" },
      { step: "Invoice", t: "Invoices with balances", d: "An invoice records the payment and shows the balance.", img: P("sl-pay"), alt: "A woman holding a card and a phone", ui: INVOICE_PAID, open: "billing" },
      { step: "Follow up", t: "Patients due back", d: "A follow up carries a due date and an owner, and patients due back are identified.", img: P("sl-call"), alt: "A doctor on the phone at her desk", ui: FOLLOWS, open: "followups" },
    ],
    qaTitle: "Questions from general clinics.", qaLine: "Short answers on enquiries, the schedule and patients due back.",
    qa: [
      ["Who owns an enquiry?", "Whoever you assign. The enquiry shows its source, a status and its owner."],
      ["How do I find patients due back?", "Follow ups carry a due date and an owner, and the Recall agent lists patients due back for your team to review."],
      ["Can several providers share the schedule?", "Yes. The Calendar shows day, week and month views by provider."],
      ["Can patients book online?", "Yes. A booking page lists your services, providers and rules, and it can sit on your website."],
    ],
    next: ["dental", "aesthetics", "multi-specialty", "small"],
    closeTitle: "Show us how your clinic runs today.", closeLine: "Tell us how patients enquire, book and return, and we will walk through EVOQ Healthcare with that in mind.",
  }),

  /* ===== 8. Multi specialty ===== */
  make({
    id: "multi-specialty", kind: "specialty", label: "Multi specialty", meta: "multi specialty clinics", eyebrow: "Multi specialty clinics",
    headline: "Provider schedules, enquiries and records for a multi specialty clinic.",
    line: "Appointments are organized across providers and services, and enquiries show where they came from, including patient referrals.",
    photo: { src: P("hero-team"), alt: "A team of clinic staff in coats and scrubs smiling together", ratio: "16/9" },
    heroCard: { title: "Today", sub: "26 appointments, 5 waiting", rows: [
      row("10:00", "Sarah Johnson", "Injectable treatment · Dr. Patel", "Waiting 12 min", "wait"), row("10:00", "David Wilson", "Physiotherapy session · Dr. Mehta", "In visit", "visit"),
      row("10:15", "Michael Thomas", "Follow up · Dr. Rao", "Waiting 5 min", "wait"), row("11:00", "Marcus Lee", "Skin consultation · Dr. Rao", "Scheduled", "sch"),
    ] },
    icons: ["users", "chart", "calendar"], theme: "default", flowTitle: "How a multi specialty clinic runs in EVOQ.", flowRatio: "3/2", collage: ["calendar", "enquiries", "analytics"],
    exTitle: "The features multi specialty clinics use, by solution.",
    groups: [
      grp("Practice Operations", "begin", ["Calendar: by provider", CH.ops[0]], "calendarProviders", "today", "record"),
      grp("Patient Relationships", "begin", ["Enquiry source: patient referral", CH.rel[1]], "enquiries", "referrals", "followups"),
      grp("Patient Access & Payments", "later", CH.access, "booking", "billing"),
      grp("Patient Engagement", "later", [CH.eng[1]], "campaigns"),
      grp("Growth and Insights", "later", CH.growth, "analytics", "insights"),
    ],
    steps: [
      { step: "Booking", t: "Bookings by service and provider", d: "Patients pick a service and a provider from your booking page.", img: P("pl-cafe"), alt: "A woman looking at her phone outdoors", ui: slots("Consultation", "Dr. Rao", "Tue, Oct 13"), open: "booking" },
      { step: "Schedules", t: "Provider schedules", d: "The Calendar shows the schedule by provider, so you see who is where.", img: P("pl-wallcal"), alt: "A person writing on a large wall calendar", ui: list("Calendar", "By provider", [["Dr. Patel", "Medical aesthetics"], ["Dr. Rao", "Dermatology"]]), open: "calendarProviders" },
      { step: "Sources", t: "Enquiry sources", d: "Enquiries show where they came from, including patient referrals.", img: P("pl-docs"), alt: "Two doctors discussing at a desk with a monitor", ui: status("Enquiry", "Henry Larsen", "Patient referral", "visit", "A referral is recorded with its source and next step."), open: "referrals" },
      { step: "Record", t: "The patient record", d: "The record holds notes, consent and history for the providers who see the patient.", img: S("crm-features-doctor"), alt: "A doctor holding a tablet", ui: status("Patient record", "Sarah Johnson", "Visits", "visit", "Providers you allow can open the record."), open: "record" },
      { step: "Reports", t: "Reports by service", d: "Analytics covers services and capacity, with a note under the figure.", img: P("pl-laptop"), alt: "A laptop showing a report", ui: ANALYTICS("Services and capacity", "Services"), open: "analytics" },
    ],
    qaTitle: "Questions from multi specialty clinics.", qaLine: "Short answers on providers, services, referrals and records.",
    qa: [
      ["Can patients choose a provider?", "Yes. The booking page lists your providers and services, with your rules."],
      ["Are referrals between departments tracked?", "A patient referral is recorded as an enquiry source with a next step. Referrals between departments are not in the app today."],
      ["Does a patient have a record per provider?", "The patient record belongs to the patient, and the providers you allow can open it. Roles and permissions control who sees what."],
      ["Can I report by service?", "Yes. Analytics includes services and capacity."],
    ],
    next: ["group", "general", "dermatology", "practice-manager"],
    closeTitle: "Show us how your clinic runs today.", closeLine: "Tell us which specialties and providers you run, and we will walk through EVOQ Healthcare with that in mind.",
  }),

  /* ===== 9. More specialties ===== */
  make({
    id: "more-specialties", kind: "specialty", label: "More specialties", meta: "specialty clinics", eyebrow: "Specialty clinics",
    headline: "Appointments, enquiries and follow ups for specialty clinics.",
    line: "For eye care, ENT, pediatrics, women's health and fertility, orthopedics and chiropractic, mental health and therapy, Ayurveda and traditional medicine, and other healthcare.",
    photo: { src: P("hero-eye"), alt: "An eye specialist examining a patient at a slit lamp", ratio: "4/3" },
    specialties: ["Eye care", "ENT", "Pediatrics", "Women's health and fertility", "Orthopedics and chiropractic", "Mental health and therapy", "Ayurveda and traditional medicine", "Other healthcare"],
    heroCard: { title: "Today", sub: "18 appointments, 3 waiting", rows: [
      row("10:00", "Sarah Johnson", "Consultation · Dr. Patel", "Waiting 12 min", "wait"), row("10:15", "Michael Thomas", "Follow up · Dr. Rao", "Waiting 5 min", "wait"),
      row("10:45", "Priya Menon", "Review · Dr. Patel", "Arrived", "arr"), row("11:00", "Marcus Lee", "Consultation · Dr. Rao", "Scheduled", "sch"),
    ] },
    icons: ["heart", "calendar", "message"], theme: "general", flowTitle: "How a visit runs in EVOQ.", flowRatio: "16/9", collage: ["enquiries", "calendar", "followups"],
    exTitle: "The features specialty clinics use, by solution.",
    groups: [
      grp("Patient Relationships", "begin", CH.rel, "enquiries", "followups", "referrals"),
      grp("Practice Operations", "begin", CH.ops, "today", "calendarProviders", "record"),
      grp("Patient Access & Payments", "later", CH.access, "booking", "billing"),
      grp("Patient Engagement", "later", CH.eng, "recall", "campaigns"),
      grp("Growth and Insights", "later", CH.growth, "analytics", "insights"),
    ],
    steps: [
      { step: "Enquiry", t: "Enquiries with an owner", d: "An enquiry carries a source, a status and an owner.", img: P("out-solo-2"), alt: "A woman smiling on a phone call at home", ui: status("Enquiry", "Owen Reeves, General enquiry", "New", "sch", "Next step: make first contact, Oct 8."), open: "enquiries" },
      { step: "Booking", t: "Appointments by provider", d: "The Calendar shows the schedule by provider.", img: P("pl-sofa"), alt: "A woman on a sofa on a call with a laptop", ui: slots("Consultation", "Dr. Patel", "Tue, Oct 13"), open: "calendarProviders" },
      { step: "Visit", t: "Consultations on Today", d: "Today lists who has arrived, who is waiting and who is next.", img: S("hc-card-crm-2"), alt: "A doctor at a desk with a patient", ui: TODAY_WAIT, open: "today" },
      { step: "Invoice", t: "Invoices with balances", d: "An invoice records the payment and shows the balance.", img: P("sl-book"), alt: "A woman looking at her phone", ui: INVOICE_PAID, open: "billing" },
      { step: "Follow up", t: "Patients due back", d: "A follow up carries a due date and an owner, and patients due back are identified.", img: P("pl-phone2"), alt: "A woman on a phone call", ui: FOLLOWS, open: "followups" },
    ],
    qaTitle: "Questions from specialty clinics.", qaLine: "Short answers on enquiries, the schedule, patients due back and your specialty.",
    qa: [
      ["Who owns an enquiry?", "Whoever you assign. The enquiry shows its source, a status and its owner."],
      ["How do I find patients due back?", "Follow ups carry a due date and an owner, and the Recall agent lists patients due back for your team to review."],
      ["Does my specialty change the app?", "The clinic type setting changes defaults, terminology, templates and visit tabs, and the shared core features stay available."],
      ["Can patients book online?", "Yes. A booking page lists your services, providers and rules, and it can sit on your website."],
    ],
    next: ["general", "dental", "aesthetics", "small"],
    closeTitle: "Show us how your clinic runs today.", closeLine: "Tell us your specialty and how patients book, visit and return, and we will walk through EVOQ Healthcare with that in mind.",
  }),

  /* ===== 10. Owner ===== */
  make({
    id: "owner", kind: "role", label: "Owner", meta: "owners", eyebrow: "For owners",
    headline: "Reports, billing and access, from the owner's seat.",
    line: "Open Today for the practice overview, then Analytics for what is working and Billing for invoices and balances.",
    photo: { src: P("next-owner"), alt: "A clinic owner working at a desk with a laptop", ratio: "3/2" },
    heroCard: { kind: "figures", title: "Practice overview", sub: "Today", figs: [["20", "Appointments"], ["8", "Arrived"], ["3", "Waiting"], ["1", "In progress"]] },
    icons: ["chart", "receipt", "person"], theme: "general", flowTitle: "First tasks for an owner.", flowRatio: "3/2", collage: ["today", "analytics", "billing"],
    exTitle: "The features an owner uses, by solution.",
    groups: [
      grp("Growth and Insights", "begin", CH.growth, "analytics", "insights"),
      grp("Practice Operations", "begin", ["Roles: who sees what", CH.ops[0]], "today", "calendar", "roles"),
      grp("Patient Access & Payments", "later", CH.access, "billing", "booking"),
    ],
    accessPanel: {
      title: "What an owner can access.", line: "Owners have full access, and they set the access for the other roles.",
      items: ["Patient data", "Clinical notes", "Photos", "Financials", "Refunds", "Inventory", "Reports", "Exports", "Settings", "AI actions", "Enquiries", "Bookings", "Campaigns"],
    },
    steps: [
      { step: "Overview", t: "The practice on Today", d: "Today gives the practice overview for the day.", img: P("pl-pair"), alt: "Two colleagues looking at a laptop together", ui: status("Practice overview", "Today", "20 appointments", "visit", "8 arrived, 3 waiting."), open: "today" },
      { step: "Reports", t: "What is working in Analytics", d: "Reports cover the clinic, patients, acquisition, services, capacity and financials, with a note under the figure.", img: S("pm-insights"), alt: "A person looking at a report on a laptop", ui: ANALYTICS("Financials", "Clinic"), open: "analytics" },
      { step: "Billing", t: "Invoices and balances", d: "Billing lists invoices, payments recorded and balances.", img: P("pl-calc"), alt: "Hands working through papers beside a calculator", ui: INVOICE_PART, open: "billing" },
      { step: "Access", t: "Who can see what", d: "Set access in Roles and permissions. Owners have full access.", img: P("pl-chat"), alt: "Two staff members talking in a corridor", ui: list("Roles and permissions", "Settings", [["Priya Menon", "Owner, full access"], ["Emily Carter", "Front desk"]]), open: "roles" },
      { step: "Log", t: "A log of settings changes", d: "Settings changes are written to an audit log.", img: P("pl-type"), alt: "Hands typing on a keyboard", ui: status("Audit log", "Settings", "Updated", "arr", "Roles changed by Priya Menon."), open: "roles" },
    ],
    qaTitle: "Questions from owners.", qaLine: "Short answers on reports, billing and access.",
    qa: [
      ["What does an owner see first?", "Today, as the practice overview, then Analytics."],
      ["Can I limit what staff see?", "Yes. Roles and permissions control access, and settings changes are written to an audit log."],
      ["Does Billing take payments?", "Billing records payments and balances on invoices. Online payments can be added on top, through your own payment setup."],
      ["How are the figures worked out?", "Analytics puts a note under the figure that explains how it is worked out."],
    ],
    next: ["practice-manager", "provider", "front-desk", "marketing"],
    closeTitle: "Show us how you run the clinic today.", closeLine: "Tell us which reports and permissions matter most to you, and we will walk through EVOQ Healthcare with that in mind.",
  }),

  /* ===== 11. Practice manager ===== */
  make({
    id: "practice-manager", kind: "role", label: "Practice manager", meta: "practice managers", eyebrow: "For practice managers",
    headline: "Work through what needs attention, then plan what comes next.",
    line: "Today lists overdue follow ups, cancellations, no shows, waiting patients, low stock, balances and schedule gaps.",
    photo: { src: P("next-manager"), alt: "Two clinicians looking at a tablet together", ratio: "16/9" },
    heroCard: { kind: "list", title: "Needs attention", sub: "Today", items: ["2 follow-ups overdue", "1 patient waiting more than 10 minutes", "1 no-show recorded, Rahul Verma, 9:45 AM", "2 low stock alerts, Gloves, 4 boxes remaining"] },
    icons: ["clock", "message", "receipt"], theme: "general", flowTitle: "First tasks for a practice manager.", flowRatio: "3/2", collage: ["today", "enquiries", "billing"],
    exTitle: "The features a practice manager uses, by solution.",
    groups: [
      grp("Practice Operations", "begin", CH.ops, "today", "calendar", "record"),
      grp("Patient Relationships", "begin", CH.rel, "enquiries", "followups"),
      grp("Patient Access & Payments", "later", CH.access, "billing", "booking"),
      grp("Patient Engagement", "later", CH.eng, "campaigns", "audience"),
      grp("Growth and Insights", "later", [CH.growth[1]], "analytics"),
    ],
    steps: [
      { step: "Attention", t: "Needs attention, worked through", d: "Needs attention lists what has gone overdue or gone wrong during the day.", img: P("pl-clip"), alt: "A hand holding a pen over a clipboard", ui: status("Needs attention", "Today", "4 items", "wait", "2 follow-ups overdue, 1 no-show recorded."), open: "today" },
      { step: "Enquiries", t: "Open enquiries moved on", d: "Enquiries carry a source, a status and an owner, in a list, a board or a flow.", img: P("pl-chat"), alt: "Two staff members talking in a corridor", ui: status("Enquiry", "Caleb Frost", "Contacted", "visit", "Follow up on questions, Oct 5 (overdue)."), open: "enquiries" },
      { step: "Schedule", t: "Schedule gaps filled", d: "The Calendar shows day, week and month views, and the Appointment agent lists schedule gaps.", img: P("pl-roster"), alt: "A printed appointment roster on a clipboard", ui: status("Calendar", "Appointment agent", "7 schedule gaps", "wait", "Listed for your team to review."), open: "calendar" },
      { step: "Billing", t: "Balances checked", d: "Billing lists invoices, payments recorded and balances.", img: P("pl-calc"), alt: "Hands working through papers beside a calculator", ui: INVOICE_PART, open: "billing" },
      { step: "Campaigns", t: "Campaigns planned ahead", d: "Plan an email or SMS campaign for patients who agreed to marketing.", img: P("pl-chart"), alt: "A hand with a stylus on a tablet beside printed charts", ui: AUDIENCE, open: "campaigns" },
    ],
    qaTitle: "Questions from practice managers.", qaLine: "Short answers on Needs attention, access and campaigns.",
    qa: [
      ["What is in Needs attention?", "Overdue follow ups, cancellations, no shows, waiting patients, low stock, balances and schedule gaps."],
      ["Do agents change records?", "No. Agents list items for your team, and nothing changes until a person approves it."],
      ["Can I plan campaigns?", "Yes. Campaigns are planned and scheduled for patients who agreed to marketing, and sent through your own provider."],
      ["What can my role see?", "Roles and permissions decide, and owners set them."],
    ],
    next: ["owner", "provider", "front-desk", "marketing"],
    closeTitle: "Show us how you run the day today.", closeLine: "Tell us what lands on your desk first, and we will walk through EVOQ Healthcare with that in mind.",
  }),

  /* ===== 12. Provider ===== */
  make({
    id: "provider", kind: "role", label: "Provider", meta: "providers", eyebrow: "For providers",
    headline: "Your clinical day: who is waiting, the visit and the follow ups.",
    line: "Today shows your appointments, who is waiting and who is next, and notes are written inside the visit.",
    photo: { src: P("next-provider"), alt: "A smiling doctor talking with a patient in a clinic room", ratio: "3/2" },
    heroCard: { title: "Today", sub: "8 appointments, 1 waiting", rows: [
      row("10:00", "Sarah Johnson", "Consultation · Dr. Patel", "Waiting 12 min", "wait"), row("10:45", "Priya Menon", "Treatment review · Dr. Patel", "Arrived", "arr"),
      row("11:15", "Daniel Cooper", "Follow up · Dr. Patel", "Scheduled", "sch"), row("11:45", "Marcus Lee", "Consultation · Dr. Patel", "Scheduled", "sch"),
    ] },
    icons: ["person", "calendar", "tick"], theme: "provider", singleProvider: true, flowTitle: "First tasks for a provider.", flowRatio: "3/2", collage: ["today", "record", "followups"],
    exTitle: "The features a provider uses, by solution.",
    groups: [
      grp("Practice Operations", "begin", CH.ops, "today", "record", "calendar"),
      grp("Patient Relationships", "begin", [CH.rel[1]], "followups"),
      grp("Patient Engagement", "later", ["Visit Preparation agent: documented items", "It does not diagnose"], "prep"),
    ],
    steps: [
      { step: "Today", t: "Your appointments on Today", d: "Your day lists your appointments, who is waiting and who is next.", img: S("crm-features-doctor"), alt: "A doctor holding a tablet", ui: TODAY_WAIT, open: "today" },
      { step: "Visit", t: "The visit started", d: "Start the visit for the patient who is waiting.", img: P("pl-papers"), alt: "A clinician pointing at a document with a patient", ui: VISIT("Sarah Johnson, Dr. Patel"), open: "today" },
      { step: "Notes", t: "Notes inside the visit", d: "Notes are written inside the visit and stay on the patient record.", img: P("pl-clip"), alt: "A hand holding a pen over a clipboard", ui: status("Visit notes", "Sarah Johnson, Dr. Patel", "Added", "arr", "Notes are written inside the visit."), open: "record" },
      { step: "Preparation", t: "A summary before the visit", d: "The Visit Preparation agent lists what is documented before the visit. It does not diagnose, prescribe or recommend treatment.", img: P("pl-docs"), alt: "Two doctors discussing at a desk with a monitor", ui: status("Visit Preparation", "Sarah Johnson", "Documented", "visit", "Allergies and history from the record."), open: "prep" },
      { step: "Follow ups", t: "Overdue follow ups completed", d: "Complete overdue follow ups from Needs attention.", img: P("pl-consult"), alt: "A practitioner and a client at a table with a tablet, seen from above", ui: FOLLOWS, open: "followups" },
    ],
    qaTitle: "Questions from providers.", qaLine: "Short answers on the day, notes and what agents do.",
    qa: [
      ["What do I see first?", "Today, as your clinical day."],
      ["Where do I write notes?", "Inside the visit. They stay on the patient record."],
      ["Does EVOQ diagnose?", "No. Ask EVI summarizes documented records, and the Visit Preparation agent does not diagnose, prescribe or recommend treatment."],
      ["Who sees my patients?", "Roles and permissions control access to patient data, and owners set them."],
    ],
    next: ["front-desk", "practice-manager", "owner", "marketing"],
    closeTitle: "Show us how your day runs today.", closeLine: "Tell us how you prepare for a visit and record it, and we will walk through EVOQ Healthcare with that in mind.",
  }),

  /* ===== 13. Marketing ===== */
  make({
    id: "marketing", kind: "role", label: "Marketing", meta: "marketing", eyebrow: "For marketing",
    headline: "Which sources bring enquiries, and how many become appointments.",
    line: "Marketing Insights compares conversion by source and service, and the role has no access to patient or appointment records.",
    photo: { src: P("next-marketing"), alt: "A clinician working at a laptop in an office", ratio: "3/2" },
    heroCard: { kind: "table", title: "Marketing Insights", sub: "Conversion by source, last 30 days", cols: ["Source", "Enquiries", "Booked", "Rate"], rows: [["Website form", "13", "2", "15%"], ["Campaign", "7", "4", "57%"], ["Walk-in", "9", "0", "0%"], ["Phone call", "5", "0", "0%"]] },
    icons: ["chart", "message", "bell"], theme: "general", flowTitle: "First tasks for marketing.", flowRatio: "3/2", collage: ["conversion", "campaigns", "audience"],
    exTitle: "The features marketing uses, by solution.",
    groups: [
      grp("Growth and Insights", "begin", CH.growth, "insights", "analytics"),
      grp("Patient Engagement", "begin", [CH.eng[1], "Audience: who agreed, who is left out"], "campaigns", "audience"),
    ],
    accessPanel: { title: "What marketing can access.", line: "The Marketing role has no access to patient and appointment records." },
    steps: [
      { step: "Sources", t: "Enquiry sources compared", d: "Marketing Insights shows which sources send enquiries.", img: P("pl-laptop"), alt: "A laptop showing a report", ui: status("Marketing Insights", "Last 30 days", "38 enquiries", "visit", "Website form, walk in, campaign, phone call, social media and patient referral."), open: "insights" },
      { step: "Conversion", t: "Conversion by source and service", d: "Compare how many enquiries become appointments, by source, service and campaign.", img: P("pl-desk"), alt: "A laptop and printed charts on a desk", ui: status("Conversion by source", "Marketing Insights", "18%", "arr", "7 of 38 enquiries became appointments."), open: "insights" },
      { step: "Audience", t: "Patients who agreed to marketing", d: "The audience shows who agreed to hear from you and who is left out.", img: P("pl-family"), alt: "A large group of people posing together outside a house", ui: status("Campaign audience", "Autumn reminder", "7 eligible", "arr", "14 left out."), open: "audience" },
      { step: "Campaign", t: "Campaigns scheduled for the audience", d: "Plan and schedule an email or SMS campaign, sent through your own provider.", img: P("pl-open"), alt: "A clipboard and a laptop on a marble desk", ui: status("Campaign", "Autumn health check reminder", "Planned", "visit", "Nothing is sent until your provider is connected."), open: "campaigns" },
      { step: "Access", t: "Access without patient records", d: "The Marketing role has no access to patient and appointment records.", img: P("pl-type"), alt: "Hands typing on a keyboard", ui: status("Marketing role", "Roles and permissions", "No patient records", "sch", "No access to patient and appointment information."), open: "audience" },
    ],
    qaTitle: "Questions from marketing.", qaLine: "Short answers on sources, campaigns and what the role can see.",
    qa: [
      ["Which sources are compared?", "The sources on your enquiries, with conversion by source, service and campaign."],
      ["Does EVOQ show return on spend?", "No. Marketing Insights shows enquiries and how many become appointments, and it does not track return on spend or campaign responses."],
      ["Who receives a campaign?", "Patients who agreed to marketing. Campaigns go through your own email or SMS provider."],
      ["Can marketing see patient records?", "No. The role has no access to patient or appointment records."],
    ],
    next: ["owner", "practice-manager", "front-desk", "provider"],
    closeTitle: "Show us how your marketing runs today.", closeLine: "Tell us where your enquiries come from, and we will walk through EVOQ Healthcare with that in mind.",
  }),
];

export const MORE_VIEWS: Partial<Record<ViewId, View>> = Object.fromEntries(MORE.map((v) => [v.id, v]));
