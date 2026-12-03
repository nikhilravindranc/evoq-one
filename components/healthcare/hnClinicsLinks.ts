import { BASE } from "./hnData";
import type { ViewId } from "./hnClinicsViews";

/* The Clinics page keeps its view in the address as ?for=<id>. Choosing a view pushes a new address without reloading the page; Next.js keeps
   useSearchParams in step, so every part of the page reads the same view. */

export const CLINICS = `${BASE}/clinics`;
export const viewHref = (id: ViewId) => (id === "overview" ? CLINICS : `${CLINICS}?for=${id}`);

export function goView(id: ViewId) {
  window.history.pushState(null, "", viewHref(id));
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top: 0, behavior: calm ? "auto" : "smooth" });
}
