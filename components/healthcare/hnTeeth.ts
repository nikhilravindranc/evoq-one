/* Tooth drawing geometry, taken from the EVOQ app (src/lib/tooth-shapes.ts) so the dental screens draw the same teeth the app draws.
   Every tooth is drawn with its roots up and its biting edge down (an upper tooth); a lower tooth is the same drawing turned upside down.
   Coordinates: x from 0 to the tooth's width, y from 0 (root tip) to 84 (biting edge). The crown starts at y = 46. */

export type ToothType = "molar" | "premolar" | "canine" | "incisor" | "lateral";
export interface ToothShape { w: number; crown: string; roots: string[]; rootsLower?: string[] }

const rr = (w: number, bottom: string) => `M3,46 H${w - 3} L${w},66 ${bottom} Z`;
export const SHAPES: Record<ToothType, ToothShape> = {
  molar: {
    w: 44,
    crown: "M3,46 H41 L44,66 Q44,78 38,81 Q33,86 28,82 Q22,78 16,82 Q11,86 6,81 Q0,78 0,66 Z",
    roots: ["M6,46 Q2,26 6,6 Q10,0 12,8 Q14,28 16,46 Z", "M17,46 Q20,28 22,4 Q24,28 27,46 Z", "M28,46 Q30,28 32,8 Q34,0 38,6 Q42,26 38,46 Z"],
    rootsLower: ["M4,46 Q2,24 8,4 Q12,0 14,10 Q16,30 20,46 Z", "M24,46 Q28,30 30,10 Q32,0 36,4 Q42,24 40,46 Z"],
  },
  premolar: { w: 32, crown: "M3,46 H29 L32,66 Q32,78 24,82 Q16,86 8,82 Q0,78 0,66 Z", roots: ["M7,46 Q10,24 16,2 Q22,24 25,46 Z"] },
  canine: { w: 30, crown: "M3,46 H27 L30,64 Q28,76 15,88 Q2,76 0,64 Z", roots: ["M6,46 Q9,20 15,0 Q21,20 24,46 Z"] },
  incisor: { w: 30, crown: rr(30, "Q30,80 28,84 H2 Q0,80 0,66"), roots: ["M6,46 Q9,24 15,4 Q21,24 24,46 Z"] },
  lateral: { w: 25, crown: rr(25, "Q25,80 23,84 H2 Q0,80 0,66"), roots: ["M5,46 Q8,24 12.5,4 Q17,24 20,46 Z"] },
};
/** Surface regions on a crown seen from the cheek side, as paths. M and D are the sides, O is the biting band, B the face, L a small marker (it is behind the tooth). */
export function surfaceRegion(type: ToothType, s: string, mesialRight: boolean): string {
  const w = SHAPES[type].w; const side = Math.max(6, w * 0.26);
  const left = (mesialRight ? "D" : "M"); // which of M and D sits on the left of the drawing
  switch (s) {
    case "O": case "I": return `M1,70 H${w - 1} V84 H1 Z`;
    case "B": return `M${side},52 H${w - side} V70 H${side} Z`;
    case "L": return `M${w / 2 - 6},49 H${w / 2 + 6} V55 H${w / 2 - 6} Z`;
    default: return s === left ? `M1,48 H${side} V84 H1 Z` : `M${w - side},48 H${w - 1} V84 H${w - side} Z`;
  }
}

/* ---------- Numbering ---------- */
/** Permanent teeth are 1 to 32 (Universal numbering). Child teeth are 33 to 52, shown as the letters A to T. */
export const PRIMARY_FIRST = 33;
export const isPrimary = (n: number) => n >= PRIMARY_FIRST && n <= 52;
export const toothLabel = (n: number) => (isPrimary(n) ? String.fromCharCode(65 + n - PRIMARY_FIRST) : String(n));
/** A to J across the top from the patient's right, T down to K across the bottom. */
export const PRIMARY_UPPER = Array.from({ length: 10 }, (_, i) => PRIMARY_FIRST + i);
export const PRIMARY_LOWER = Array.from({ length: 10 }, (_, i) => PRIMARY_FIRST + 19 - i);
export const isUpper = (n: number) => (isPrimary(n) ? n - PRIMARY_FIRST < 10 : n <= 16);
/** Position inside its quadrant, 1 = farthest back, up to the central incisor. */
export function posInQuadrant(n: number): number {
  if (isPrimary(n)) { const i = n - PRIMARY_FIRST; const k = i < 10 ? i : 19 - i; return (k < 5 ? k : 9 - k) + 1; } // 1 second molar ... 5 central incisor
  return n <= 8 ? n : n <= 16 ? 17 - n : n <= 24 ? n - 16 : 33 - n; // 1 third molar ... 8 central incisor
}
export function toothType(n: number): ToothType {
  const q = posInQuadrant(n);
  if (isPrimary(n)) return q <= 2 ? "molar" : q === 3 ? "canine" : q === 4 ? "lateral" : "incisor";
  return q <= 3 ? "molar" : q <= 5 ? "premolar" : q === 6 ? "canine" : q === 7 ? "lateral" : "incisor";
}
/** True for teeth on the patient's right side, which is the left half of the chart. */
export const isRightSide = (n: number) => (isPrimary(n) ? ((n - PRIMARY_FIRST) % 10) < 5 && (n - PRIMARY_FIRST) < 10 || ((n - PRIMARY_FIRST) >= 15) : n <= 8 || n >= 25);
/** The mesial side faces the middle of the mouth, so on the right half of the chart it is the right edge of the drawing. */
export const mesialIsRight = (n: number) => isRightSide(n);
/** Drawing scale: child teeth are smaller. */
export const toothScale = (n: number) => (isPrimary(n) ? 0.8 : 1);
export const rootsFor = (n: number): string[] => { const s = SHAPES[toothType(n)]; return !isUpper(n) && s.rootsLower ? s.rootsLower : s.roots; };
