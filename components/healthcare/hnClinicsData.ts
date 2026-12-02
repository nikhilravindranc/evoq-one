/* Content for the Clinics page (docs/healthcare-landing-plan.md, sections 5 and 5a). Written per clinic type, per size and per role, then combined, so
   every combination resolves to a sensible view. Wording follows docs/healthcare-main-page-copy.md. The defaults are General, no size and no role. */

export type TypeId = "general" | "dental" | "aesthetics" | "dermatology" | "physiotherapy" | "multi";
export type SizeId = "solo" | "small" | "group";
export type RoleId = "owner" | "manager" | "provider" | "frontdesk" | "marketing";

export const SOLUTION_NAMES = ["Patient Relationships", "Practice Operations", "Patient Engagement", "Patient Access & Payments", "Growth and Insights"] as const;
export type SolutionName = (typeof SOLUTION_NAMES)[number];

export type ClinicType = { id: TypeId; label: string; noun: string; services: string[]; steps: string[]; outcomes: string[]; start: SolutionName[]; photo: string; alt: string };

export const TYPES: ClinicType[] = [
  {
    id: "general", label: "General", noun: "general clinics", services: ["Consultation", "Follow up"], steps: ["Enquiry", "Booking", "Visit", "Invoice", "Follow up"],
    outcomes: ["Enquiries get a named owner.", "Appointments are organized by provider and room.", "Patients due back are identified."],
    start: ["Patient Relationships", "Practice Operations"], photo: "clinic-general", alt: "A bright consultation room in a general clinic",
  },
  {
    id: "dental", label: "Dental", noun: "dental clinics", services: ["Check up", "Treatment plan", "Recall"], steps: ["Booking", "Visit", "Treatment plan", "Recall"],
    outcomes: ["Recalls get a due date.", "Treatment plans are followed up.", "Rooms and providers are scheduled with clashes flagged."],
    start: ["Practice Operations", "Patient Engagement"], photo: "clinic-dental", alt: "A dental treatment room with a chair and overhead light",
  },
  {
    id: "aesthetics", label: "Aesthetics and wellness", noun: "aesthetics and wellness clinics", services: ["Consultation", "Treatment course", "Package"], steps: ["Enquiry", "Consultation", "Consent", "Treatment", "Follow up"],
    outcomes: ["Enquiries are tracked through to the consultation.", "Consent and photos stay on the patient record.", "Patients due back are identified."],
    start: ["Patient Relationships", "Patient Engagement"], photo: "clinic-aesthetics", alt: "A calm treatment room in an aesthetics clinic",
  },
  {
    id: "dermatology", label: "Dermatology", noun: "dermatology clinics", services: ["Consultation", "Treatment", "Review"], steps: ["Booking", "Visit", "Photos and notes", "Review"],
    outcomes: ["Photos and notes sit on the patient record.", "Review visits are given a due date.", "Patients due back are identified."],
    start: ["Practice Operations", "Patient Engagement"], photo: "clinic-dermatology", alt: "A dermatologist examining a patient's skin",
  },
  {
    id: "physiotherapy", label: "Physiotherapy", noun: "physiotherapy clinics", services: ["Assessment", "Programme", "Review"], steps: ["Booking", "Assessment", "Sessions", "Review"],
    outcomes: ["Programmes are tracked on the patient record.", "Missed appointments are reviewed.", "Notes and care history sit on the record."],
    start: ["Practice Operations", "Patient Engagement"], photo: "clinic-physio", alt: "A physiotherapist working with a patient in a bright room",
  },
  {
    id: "multi", label: "Multi specialty", noun: "clinics with several specialties", services: ["Several providers", "Several services"], steps: ["Enquiry", "Booking", "Visit", "Invoice", "Follow up"],
    outcomes: ["Provider schedules are organized across services.", "Enquiries show where they came from, including patient referrals.", "Providers open the patient record from their own schedule."],
    start: ["Practice Operations", "Patient Relationships"], photo: "clinic-multi", alt: "A reception area in a clinic with several specialties",
  },
];

/* More specialities show the General view with a line that names the speciality. */
export const SPECIALITIES = ["Eye care", "ENT", "Pediatrics", "Women's health and fertility", "Orthopedics and chiropractic", "Mental health and therapy", "Ayurveda and traditional medicine", "Other healthcare"];

export type ClinicSize = { id: SizeId; label: string; line: string; text: string; solutions: SolutionName[] };

export const SIZES: ClinicSize[] = [
  { id: "solo", label: "Solo practitioner", line: "Start with the day and bookings.", text: "Practice Operations and online booking come first, so the schedule and the booking page run before anything else is added.", solutions: ["Practice Operations", "Patient Access & Payments"] },
  { id: "small", label: "Small clinic", line: "Add enquiries and follow ups.", text: "Patient Relationships and Patient Engagement join the schedule, so enquiries have owners and patients due back are found.", solutions: ["Practice Operations", "Patient Relationships", "Patient Engagement"] },
  { id: "group", label: "Group practice", line: "Add insights, locations and team permissions.", text: "Growth and Insights comes in, with filters by location. Roles control who sees patient data, notes, photos, financials, refunds, reports and AI actions.", solutions: ["Practice Operations", "Patient Relationships", "Patient Engagement", "Growth and Insights"] },
];

export type ClinicRole = { id: RoleId; label: string; avatar: string; first: string; tasks: string[]; demo: string[] };

export const ROLES: ClinicRole[] = [
  {
    id: "owner", label: "Owner", avatar: "priya", first: "Marketing Insights and Analytics show how the clinic is doing.",
    tasks: ["Read what is working in Analytics.", "Review invoices and balances in Billing.", "Set who can see what in Roles and permissions."],
    demo: ["Analytics and the note under each figure", "Invoices and balances", "Roles and permissions"],
  },
  {
    id: "manager", label: "Practice manager", avatar: "rohan", first: "Needs attention lists overdue follow ups, cancellations, no shows, waiting patients, low stock, balances and schedule gaps.",
    tasks: ["Work through Needs attention.", "Follow up open enquiries.", "Check billing and plan campaigns."],
    demo: ["Needs attention on Today", "Open enquiries and follow ups", "Billing and campaigns"],
  },
  {
    id: "provider", label: "Provider", avatar: "james", first: "Today shows your appointments, who is waiting and who is next.",
    tasks: ["Check who is waiting and start the visit.", "Add visit notes.", "Complete overdue follow ups."],
    demo: ["Today and your appointments", "The patient record and visit notes", "Follow ups due"],
  },
  {
    id: "frontdesk", label: "Front desk", avatar: "emily", first: "Today shows patient flow: walk ins, new patients, check in, calling patients in and check out.",
    tasks: ["Check in walk ins and arrivals.", "Call waiting patients in.", "Check out completed visits."],
    demo: ["Today and the patient flow", "Check in and check out", "Recalls and follow ups"],
  },
  {
    id: "marketing", label: "Marketing", avatar: "olivia", first: "Marketing Insights shows where enquiries come from and how many become appointments. Patient and appointment records stay out of reach.",
    tasks: ["Check which sources bring enquiries.", "Plan a campaign for patients who agreed to marketing.", "Compare conversion by source and service."],
    demo: ["Marketing Insights", "Campaigns and who is eligible", "Conversion by source and service"],
  },
];

export const ROLE_DEFAULT: RoleId = "owner";

/* The gap tabs (section 5): the problem a clinic already has, and the solution that answers it. */
export type Gap = { id: string; tab: string; line: string; solution: SolutionName };
export const GAPS: Gap[] = [
  { id: "appointments", tab: "Appointments", line: "Schedule providers and rooms, and let patients book from a page on your website.", solution: "Practice Operations" },
  { id: "enquiries", tab: "Enquiries", line: "Record enquiries with a source, a status, an owner and a next follow up.", solution: "Patient Relationships" },
  { id: "payments", tab: "Payments", line: "Raise invoices, record payments and track balances.", solution: "Patient Access & Payments" },
  { id: "return", tab: "Patients not coming back", line: "Assign follow ups with due dates and find the patients who are due back.", solution: "Patient Engagement" },
  { id: "working", tab: "No view of what works", line: "Read reports with a note under the figure on how it is worked out.", solution: "Growth and Insights" },
];

/* Reading the three picks from a link such as /clinics?type=dental&size=solo&role=frontdesk. */
export type Picks = { type: TypeId | "any"; spec: string; size: SizeId | "any"; role: RoleId | "any" };
export const DEFAULT_PICKS: Picks = { type: "general", spec: "", size: "any", role: "any" };

export function parsePicks(search: string): Picks {
  const q = new URLSearchParams(search);
  const type = q.get("type") ?? "";
  const size = q.get("size") ?? "";
  const role = q.get("role") ?? "";
  const spec = SPECIALITIES.find((s) => slug(s) === (q.get("speciality") ?? "")) ?? "";
  return {
    type: TYPES.some((t) => t.id === type) ? (type as TypeId) : "general",
    spec,
    size: SIZES.some((s) => s.id === size) ? (size as SizeId) : "any",
    role: ROLES.some((r) => r.id === role) ? (role as RoleId) : "any",
  };
}

export function picksToQuery(p: Picks): string {
  const q = new URLSearchParams();
  if (p.spec) q.set("speciality", slug(p.spec));
  else if (p.type !== "general") q.set("type", p.type);
  if (p.size !== "any") q.set("size", p.size);
  if (p.role !== "any") q.set("role", p.role);
  const s = q.toString();
  return s ? `?${s}` : "";
}

export const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/* The agenda for "What a demo covers": three items from the role, one from the type and size. */
export function agendaFor(p: Picks): string[] {
  const type = TYPES.find((t) => t.id === p.type) ?? TYPES[0];
  const role = ROLES.find((r) => r.id === (p.role === "any" ? ROLE_DEFAULT : p.role)) ?? ROLES[0];
  const size = p.size === "any" ? null : SIZES.find((s) => s.id === p.size);
  const last = size?.id === "group" ? "Locations, team permissions and insights across the group" : size?.id === "solo" ? "The booking page and the day's schedule" : `${type.label} visit steps: ${type.steps.join(", ").toLowerCase()}`;
  return [...role.demo, last];
}
