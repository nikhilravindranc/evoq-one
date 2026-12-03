import { cloneElement, isValidElement, type ReactElement, type ReactNode } from "react";

/* Sample data that fits the view. The drawn screens (HnScreens, HnScreensMore) hold one set of sample names and services. Rather than copy each screen,
   the explorer builds a screen and passes its element tree through retheme(), which swaps sample words (services, treatments, providers) for the ones a
   view needs. It changes words only, never layout or what a screen shows, so a screen still shows only what the app does. When the app has its own
   dental and other themes, each screen is checked against the real one and replaced where it differs. */

export type Dict = [string, string][];

export type SampleTheme = "default" | "dental" | "solo" | "general" | "provider" | "derm" | "physio" | "aesthetics";

const DENTAL: Dict = [
  ["Hyaluronic acid filler, 6 ml remaining", "Composite resin, 4 tubes remaining"],
  ["Forehead and eye-area programme", "Crown treatment"],
  ["Maintenance treatment", "Crown fitting"],
  ["Physiotherapy & dental", "Hygienist"],
  ["Medical aesthetics", "Dentist"],
  ["Dermatology", "Dentist"],
  ["Injectable treatment", "Crown preparation"],
  ["Physiotherapy session", "Hygiene visit"],
  ["Skin consultation", "Check up"],
  ["Dental consultation", "Consultation"],
  ["Skin: Sensitive skin", "Allergy: Latex"],
  ["Injectables", "Crowns"],
  ["Autumn skin refresh", "Autumn check up reminder"],
  ["Refresh your skin this autumn", "Time for your check up"],
  ["we are offering a skin consultation this autumn.", "it is time for your next check up."],
  ["Winter wellness check", "Winter hygiene visit"],
  ["It does not diagnose or recommend treatment, placement or dosage.", "It does not diagnose or recommend treatment."],
];

/* A solo practice has one provider. */
const SOLO: Dict = [
  ["Dr. Mehta", "Dr. Patel"],
  ["Dr. Rao", "Dr. Patel"],
  ["Tom Reyes", "Dr. Patel"],
];


/* A general clinic: consultations, follow ups and reviews. */
const GENERAL: Dict = [
  ["Hyaluronic acid filler, 6 ml remaining", "Gloves, 4 boxes remaining"],
  ["Forehead and eye-area programme", "Care plan"],
  ["Maintenance treatment", "Follow up"],
  ["Physiotherapy & dental", "General practice"],
  ["Medical aesthetics", "General practice"],
  ["Dermatology", "General practice"],
  ["Injectable treatment", "Vaccination"],
  ["Physiotherapy session", "Blood pressure check"],
  ["Skin consultation", "Health check"],
  ["Dental consultation", "Medication review"],
  ["Skin: Sensitive skin", "Allergy: Latex"],
  ["Injectables", "Vaccinations"],
  ["Autumn skin refresh", "Autumn health check reminder"],
  ["Refresh your skin this autumn", "Time for your check up"],
  ["we are offering a skin consultation this autumn.", "it is time for your next check up."],
  ["Winter wellness check", "Winter health check"],
  ["It does not diagnose or recommend treatment, placement or dosage.", "It does not diagnose or recommend treatment."],
];

/* A provider sees only their own appointments, so the other providers become the same one. */
const PROVIDER: Dict = [...GENERAL, ...SOLO];

const DERM: Dict = [
  ["Hyaluronic acid filler, 6 ml remaining", "Sunscreen samples, 20 remaining"],
  ["Forehead and eye-area programme", "Skin treatment plan"],
  ["Maintenance treatment", "Review visit"],
  ["Physiotherapy & dental", "Dermatology"],
  ["Medical aesthetics", "Dermatology"],
  ["Injectable treatment", "Skin check"],
  ["Physiotherapy session", "Review visit"],
  ["Dental consultation", "Mole check"],
  ["Injectables", "Skin checks"],
  ["Winter wellness check", "Winter skin check"],
  ["It does not diagnose or recommend treatment, placement or dosage.", "It does not diagnose or recommend treatment."],
];

const PHYSIO: Dict = [
  ["Hyaluronic acid filler, 6 ml remaining", "Resistance bands, 12 remaining"],
  ["Forehead and eye-area programme", "Shoulder programme"],
  ["Maintenance treatment", "Review session"],
  ["Physiotherapy & dental", "Physiotherapy"],
  ["Medical aesthetics", "Physiotherapy"],
  ["Dermatology", "Physiotherapy"],
  ["Injectable treatment", "Session"],
  ["Skin consultation", "Assessment"],
  ["Dental consultation", "Reassessment"],
  ["Skin: Sensitive skin", "Note: Lower back"],
  ["Injectables", "Sessions"],
  ["Autumn skin refresh", "Autumn movement check"],
  ["Refresh your skin this autumn", "Keep moving this autumn"],
  ["we are offering a skin consultation this autumn.", "we are offering an assessment this autumn."],
  ["Winter wellness check", "Winter mobility check"],
  ["It does not diagnose or recommend treatment, placement or dosage.", "It does not diagnose or recommend treatment."],
];

/* An aesthetics clinic keeps its own words. The dental and physiotherapy items of the shared set become aesthetics and wellness services. */
const AESTHETICS: Dict = [
  ["Physiotherapy & dental", "Wellness"],
  ["Physiotherapy session", "Facial treatment"],
  ["Dental consultation", "Wellness consultation"],
];

const THEMES: Record<SampleTheme, Dict> = { default: [], dental: DENTAL, solo: SOLO, general: GENERAL, provider: PROVIDER, derm: DERM, physio: PHYSIO, aesthetics: AESTHETICS };

function swap(s: string, dict: Dict): string {
  let out = s;
  for (const [from, to] of dict) if (out.includes(from)) out = out.split(from).join(to);
  return out;
}

function walk(node: unknown, dict: Dict): unknown {
  if (typeof node === "string") return swap(node, dict);
  if (Array.isArray(node)) return node.map((n) => walk(n, dict));
  if (isValidElement(node)) {
    const el = node as ReactElement<Record<string, unknown>>;
    const props: Record<string, unknown> = {};
    for (const k of Object.keys(el.props)) if (k !== "children") props[k] = walk(el.props[k], dict);
    // children go back as separate arguments, the way JSX passes them, so React does not ask for keys on static children
    const kids = el.props.children;
    const list = kids === undefined ? [] : Array.isArray(kids) ? kids : [kids];
    return cloneElement(el, props, ...list.map((c) => walk(c, dict) as ReactNode));
  }
  if (node && typeof node === "object" && Object.getPrototypeOf(node) === Object.prototype) {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(node as Record<string, unknown>)) out[k] = walk(v, dict);
    return out;
  }
  return node;
}

export function retheme(node: ReactNode, theme: SampleTheme): ReactNode {
  const dict = THEMES[theme];
  return dict.length ? (walk(node, dict) as ReactNode) : node;
}
