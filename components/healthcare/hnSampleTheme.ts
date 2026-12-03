import { cloneElement, isValidElement, type ReactElement, type ReactNode } from "react";

/* Sample data that fits the view. The drawn screens (HnScreens, HnScreensMore) hold one set of sample names and services. Rather than copy each screen,
   the explorer builds a screen and passes its element tree through retheme(), which swaps sample words (services, treatments, providers) for the ones a
   view needs. It changes words only, never layout or what a screen shows, so a screen still shows only what the app does. When the app has its own
   dental and other themes, each screen is checked against the real one and replaced where it differs. */

export type Dict = [string, string][];

export type SampleTheme = "default" | "dental" | "solo";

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
];

/* A solo practice has one provider. */
const SOLO: Dict = [
  ["Dr. Mehta", "Dr. Patel"],
  ["Dr. Rao", "Dr. Patel"],
  ["Tom Reyes", "Dr. Patel"],
];

const THEMES: Record<SampleTheme, Dict> = { default: [], dental: DENTAL, solo: SOLO };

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
