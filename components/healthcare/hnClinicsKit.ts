import type { IconName } from "./HnIcons";
import type { SampleTheme } from "./hnSampleTheme";

/* The Clinics page content (docs/healthcare-clinics-microsite-plan.md, section 8). One page, many views; the view is kept in the URL as ?for=<id>.
   Pilot views are written (dental, solo, front-desk). The other views appear in the panel but are not built yet, so they open the overview.
   Every line follows the voice rules and the logic review (7b). */

export type ViewId =
  | "overview" | "new" | "solo" | "small" | "group"
  | "general" | "dental" | "aesthetics" | "dermatology" | "physiotherapy" | "multi-specialty" | "more-specialties"
  | "owner" | "practice-manager" | "provider" | "front-desk" | "marketing";

export type ScreenKey = "today" | "calendar" | "record" | "booking" | "billing" | "followups" | "enquiries" | "enquiryList" | "campaigns" | "audience" | "agents" | "flow" | "analytics" | "conversion" | "roles" | "dentalPlans" | "dentalClaims" | "dentalLab" | "physioMissed";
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

/* The card on the hero photo is drawn from one app screen: the Today list, the overview figures, the Needs attention list or a conversion table. */
export type HeroCard =
  | { kind?: "today"; title: string; sub: string; rows: { t: string; n: string; s: string; st: string; tone: Tone }[] }
  | { kind: "figures"; title: string; sub: string; figs: [string, string][] }
  | { kind: "list"; title: string; sub: string; items: string[] }
  | { kind: "table"; title: string; sub: string; cols: string[]; rows: string[][] };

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
  /* the real app card laid over the hero photo */
  heroCard?: HeroCard;
  /* a row of specialty chips under the hero (the shared specialties view) */
  specialties?: string[];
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

export const P = (n: string) => `/healthcare/hn/${n}.webp`;
export const S = (n: string) => `/healthcare/stock/${n}.jpg`;
export const PICK = "Pick a solution, then a feature, and the screen changes with it.";


/* The feature lines already approved on the three pilot views. A view picks the ones it needs, in its own order, so a feature reads the same wherever it appears. */
export const FEAT = {
  today: { name: "Today", line: "The day's appointments, who has arrived, who is waiting and who is next. Needs attention lists overdue follow ups and cancellations.", screen: "today" },
  calendar: { name: "Calendar", line: "Day, week and month views of your schedule.", screen: "calendar" },
  calendarProviders: { name: "Calendar", line: "Day, week and month views by provider, so the schedule shows who is where.", screen: "calendar" },
  record: { name: "Patient record", line: "Notes are written inside the visit and stay on the record, with consent and history.", screen: "record" },
  recordPhotos: { name: "Patient record", line: "Photos with before and after compare, signed consent and documents sit on the record.", screen: "record" },
  patients: { name: "Patients", line: "Search a patient and open the record.", screen: "record" },
  booking: { name: "Online booking", line: "A booking page with your services and rules, which can sit on your website.", screen: "booking" },
  billing: { name: "Billing", line: "Invoices with payments recorded and balances.", screen: "billing" },
  enquiries: { name: "Enquiries", line: "Enquiries carry a source, a status and an owner.", screen: "enquiries" },
  followups: { name: "Follow ups", line: "Follow ups carry a type, a due date and an owner. Overdue ones show in Needs attention.", screen: "followups" },
  referrals: { name: "Referrals", line: "A patient referral is recorded with its source and next step.", screen: "enquiryList" },
  campaigns: { name: "Campaigns", line: "Email and SMS campaigns by audience, sent through your own email or SMS provider, with eligibility checked before you schedule.", screen: "campaigns" },
  audience: { name: "Campaign audience", line: "The audience shows who agreed to hear from you and who is left out.", screen: "audience" },
  recall: { name: "Recall list", line: "EVI lists patients due back, and your team reviews the list.", screen: "agents" },
  missed: { name: "Missed appointments", line: "EVI lists missed appointments for your team to review.", screen: "agents" },
  missedList: { name: "Missed appointments", line: "EVI lists missed appointments for your team to review.", screen: "physioMissed" },
  prep: { name: "Visit preparation", line: "EVI lists what is documented before the visit. It does not diagnose, prescribe or recommend treatment.", screen: "agents" },
  analytics: { name: "Analytics", line: "Reports with a note under the figure on how it is worked out.", screen: "analytics" },
  insights: { name: "Marketing Insights", line: "Which sources send enquiries and how many become appointments.", screen: "conversion" },
  roles: { name: "Roles and permissions", line: "Owners set who can see what, and settings changes are written to an audit log.", screen: "roles" },
  locations: { name: "Locations", line: "Filter the schedule and the reports by location.", screen: "calendar" },
} as const satisfies Record<string, Feature>;
export type FeatKey = keyof typeof FEAT;

/* One group of the explorer: the solution, its mark, two chips and the features picked from FEAT. */
export const grp = (solution: SolutionName, mark: Group["mark"], chips: string[], ...keys: FeatKey[]): Group => ({ solution, ...(mark ? { mark } : {}), chips, features: keys.map((k) => ({ ...FEAT[k] })) });
