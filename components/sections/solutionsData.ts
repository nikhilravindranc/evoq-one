/* Home Solutions section: one tab for each industry solution page. A tab shows the page's own title, the types of business the page
   opens with, and some of its solutions, each with the app behind it. Every name here is read from that page's data (components/healthcare,
   manufacturing, construction, field-service, hospitality and finance), so change the page first and then this file.
   "All industries" still shows the apps by team. Voice rules: no dashes or hyphens, no "one", no unsupported claims. */

export type AppKey =
  | "crm" | "campaigns" | "configx" | "serviceops" | "projects" | "desk" | "hrms" | "skillberry"
  | "billing" | "inventory" | "bookings" | "sync" | "ai"
  | "practice" | "booking-engine" | "surveys" | "loyalty";

/* Apps with a logo in the shared badge set use it (`badge`); the rest get a glyph tile. */
export const APPS: Record<AppKey, { name: string; badge?: string; glyph?: string; tint?: string }> = {
  crm: { name: "CRM", badge: "crm" },
  campaigns: { name: "Campaigns", badge: "campaigns" },
  configx: { name: "ConfigX", badge: "configx" },
  serviceops: { name: "ServiceOps", badge: "serviceops" },
  projects: { name: "Projects", badge: "projects" },
  desk: { name: "Desk", badge: "desk" },
  hrms: { name: "HRMS", badge: "hrms" },
  skillberry: { name: "Skillberry", badge: "skillberry" },
  billing: { name: "Billing", badge: "billing" },
  inventory: { name: "Inventory", badge: "inventory" },
  bookings: { name: "Bookings", badge: "bookings" },
  sync: { name: "Sync", badge: "sync" },
  ai: { name: "EVOQ AI", badge: "ai" },
  practice: { name: "Practice Management", glyph: "M6 3v6a4 4 0 0 0 8 0V3M10 13v2a5 5 0 0 0 10 0v-1M20 10a2 2 0 1 0 0 4 2 2 0 0 0 0-4z", tint: "#0F766E" },
  "booking-engine": { name: "Booking Engine", glyph: "M7 3v3M17 3v3M4 9h16M5.5 5h13A1.5 1.5 0 0 1 20 6.5v12a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 18.5v-12A1.5 1.5 0 0 1 5.5 5z", tint: "#0E8FA5" },
  surveys: { name: "Surveys", glyph: "M4 5h16v11H9l-5 4V5zM8 9h8M8 12h5", tint: "#7C4DDB" },
  loyalty: { name: "Loyalty", glyph: "M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z", tint: "#D9468F" },
};

export type Solution = {
  key: string; tab: string; name: string;
  lead: string; accent: string; desc: string;
  /* the types of business the page opens with */
  types: string[];
  href: string; cta: string;
  /* a second page button, for Healthcare (clinics and hospitals) */
  cta2?: { label: string; href: string };
  color: string; soft: string; btn?: string;
  place: string;
  /* the EVI board is drawn for "All industries" only; the industries show an app screen */
  records?: [string, string, string];
  person?: string; request?: string; done?: string;
  /* some of the page's own solution names */
  solutions: string[];
};

/* Tab order follows the footer, the site menu and /solutions. */
export const SOLUTIONS: Solution[] = [
  {
    key: "healthcare", tab: "Healthcare", name: "Healthcare",
    lead: "Appointments booked, the day organized, ", accent: "patients kept coming back.",
    desc: "For clinics, and for hospitals that run their own system. EVOQ Healthcare covers enquiries, the day's schedule, patient messages and online booking.",
    types: ["Clinics", "Dental", "Aesthetics and wellness", "Multi specialty clinics", "Hospitals", "Diagnostic centres", "Multi location groups"],
    href: "/solutions/healthcare/clinics", cta: "For clinics", cta2: { label: "For hospitals", href: "/solutions/healthcare/hospitals" },
    color: "#2064B6", soft: "#E8F1FB",
    place: "Brightwell Clinic · Friday",
    solutions: ["Patient Relationships", "Practice Operations", "Patient Engagement", "Patient Access & Payments"],
  },
  {
    key: "manufacturing", tab: "Manufacturing", name: "Manufacturing",
    lead: "Consistent quotes, clear delivery commitments, ", accent: "service that follows the product.",
    desc: "From the first enquiry and the configured quote to delivery and the service visit after it ships, in the order a sale moves.",
    types: ["Industrial manufacturing", "Equipment manufacturers", "Fabrication and metalworking companies", "Electrical and electronics manufacturers"],
    href: "/solutions/manufacturing", cta: "Explore manufacturing",
    color: "#1F2933", soft: "#F1F5F9",
    place: "Orders · October",
    solutions: ["Enquiries and customer relationships", "Configuration and quotes", "Production and delivery", "Installation and service"],
  },
  {
    key: "construction", tab: "Construction, Engineering & Real Estate", name: "Construction, Engineering & Real Estate",
    lead: "Enquiries followed up, projects coordinated, ", accent: "properties maintained.",
    desc: "For contractors, engineering firms, real estate agencies, developers and property operations. Pick your type of business on the page to see its solutions.",
    types: ["Construction companies and contractors", "Engineering firms", "Real estate agencies and brokers", "Developers and builders", "Property operations"],
    href: "/solutions/construction-engineering-real-estate", cta: "Explore construction",
    color: "#B4533C", soft: "#F6E9E3",
    place: "Sites · This week",
    solutions: ["Project coordination", "Tender and client enquiries", "Site requests and snags", "Handover and maintenance"],
  },
  {
    key: "field-service", tab: "Field Service, Facilities & Maintenance", name: "Field Service, Facilities & Maintenance",
    lead: "Service requests logged, work assigned, ", accent: "sites and equipment maintained.",
    desc: "For field service teams, facilities managers and maintenance teams, from the logged request to the visit and the service history by asset.",
    types: ["Field service", "Facilities management", "Equipment and asset maintenance"],
    href: "/solutions/field-service-facilities-maintenance", cta: "Explore field service",
    color: "#1777F0", soft: "#DBEAFE",
    place: "Today's jobs",
    solutions: ["Service requests", "Online booking of service visits", "Estimate, dispatch and visit", "Invoices and payments"],
  },
  {
    key: "hospitality", tab: "Hospitality, Travel & F&B", name: "Hospitality, Travel & F&B",
    lead: "Reservations confirmed, guest requests tracked, ", accent: "returning guests recognised.",
    desc: "For hotels, restaurants and travel operators, from the reservation and the guest request to the return visit.",
    types: ["Hotels & resorts", "Restaurants & cafés", "Travel & tour operators"],
    href: "/solutions/hospitality-travel-food-and-beverage", cta: "Explore hospitality",
    color: "#064E3B", soft: "#F7F1E3",
    place: "The Terrace · Today",
    solutions: ["Guest relationships", "Space & appointment bookings", "Guest requests", "Property upkeep"],
  },
  {
    key: "finance", tab: "Financial Services", name: "Financial Services",
    lead: "Client enquiries answered, service requests tracked, ", accent: "relationships kept current.",
    desc: "For banks and lenders, insurers and brokers, and wealth managers and advisers, from the client enquiry to the follow up.",
    types: ["Banking & lending", "Insurance & brokerages", "Wealth management & financial advisory"],
    href: "/solutions/financial-services", cta: "Explore financial services",
    color: "#0B2D4F", soft: "#E8EEF5",
    place: "Client reviews · This week",
    solutions: ["Customer relationships", "Service requests", "Internal coordination", "Customer engagement"],
  },
  {
    key: "all", tab: "All industries", name: "All industries",
    lead: "Start with the apps your business needs. ", accent: "Add the rest as it grows.",
    desc: "EVOQ has solutions for the industries above. For any other business, the apps combine around how you work, and EVI can point you to where to start.",
    types: [],
    href: "/industries", cta: "Explore all industries",
    color: "#4747E0", soft: "#EEEDFF",
    place: "EVOQ apps", records: ["", "", ""],
    person: "dana", request: "Which apps does a wholesale business need?", done: "Start with CRM, Inventory and Billing",
    solutions: [],
  },
];

/* Every app, by team, for the "All industries" tab. The apps EVI suggests are listed in `PICK`. */
export const ALL_APPS: { team: string; apps: AppKey[] }[] = [
  { team: "Growth", apps: ["crm", "campaigns", "configx"] },
  { team: "Operations", apps: ["serviceops", "projects", "desk", "bookings"] },
  { team: "People", apps: ["hrms", "skillberry"] },
  { team: "Finance", apps: ["billing", "inventory"] },
  { team: "Platform and AI", apps: ["sync", "ai"] },
];
export const PICK: AppKey[] = ["crm", "inventory", "billing"];
export const ALL_STEPS = ["Wholesale needs read", "Stock and orders matched", "Starting apps suggested"];
