import { C } from "./hcData";

/* Surface tokens for the new healthcare pages (docs/healthcare-landing-plan.md, section 6). The colors come from the live healthcare page.
   Each section picks a surface by name so the page alternates light and tinted bands without ad hoc colors. */

export const T = {
  navy: C.DEEP, ink: C.INK, slate: C.NAVY, soft: C.SOFT, line: C.LINE,
  blue: C.BLUE, cyan: C.CYAN, mint: C.MINT, mist: C.MIST,
  pale: "#F4FBFA", blueMist: "#EEF6FF", footer: "#1F62B3", mintTint: "#F1FAF8",
  sand: "#F6E7D3", sky: "#BFD9FB", amber: "#FFD66B",
} as const;

export const SURFACE = {
  /* page bands */
  white: "#FFFFFF",
  mist: "linear-gradient(180deg,#F4FBFA,#EEF6FF)",
  mint: T.mintTint,
  /* large rounded panels (36 to 40px) */
  panel: "linear-gradient(135deg,#EEF6FF,#E3F2F7 55%,#EAF8F4)",
  hero: "radial-gradient(60% 70% at 85% 20%,rgba(109,204,195,.28),transparent 70%),radial-gradient(50% 60% at 10% 90%,rgba(24,184,209,.16),transparent 70%),linear-gradient(135deg,#F4FBFA,#EEF6FF)",
  /* card gradients (three card and scrolling card layouts) */
  cardBlueSand: "linear-gradient(180deg,#C9DEFB,#F6E9DA)",
  cardBlue: "linear-gradient(180deg,#BBD7FA,#D5E6FC)",
  cardPeachBlue: "linear-gradient(180deg,#F9D9CC,#D3E3FA)",
  cardMintBlue: "linear-gradient(180deg,#BFE8E2,#C9DEFB)",
  /* the single dark moment: the AI feature tab */
  deep: "linear-gradient(135deg,#0E2A47,#123B5E)",
} as const;

export const RADIUS = { card: 28, panel: 40, frame: 20, pill: 999 } as const;

export const ELEVATION = {
  e1: "0 1px 0 rgba(16,42,67,.06)",
  e2: "0 14px 34px rgba(16,42,67,.14)",
  e3: "0 30px 70px rgba(16,42,67,.2),0 0 0 1px rgba(16,42,67,.08)",
} as const;
