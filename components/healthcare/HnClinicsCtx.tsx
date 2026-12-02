"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { DEFAULT_PICKS, ROLES, SIZES, SPECIALITIES, TYPES, parsePicks, picksToQuery, type Picks } from "./hnClinicsData";
import { trackCta } from "@/lib/track";

/* One filter state for the whole Clinics page (docs/healthcare-landing-plan.md, section 5). The three picks live here, so the hero, the compact chips and
   the role launcher are the same control in different places. The page renders its defaults on the server; a link such as
   /clinics?type=dental&size=solo&role=frontdesk switches to that view when the page opens. A view is shared by the link, never stored. */

type Kind = "type" | "size" | "role";

type Ctx = {
  picks: Picks;
  rev: number;
  isDefault: boolean;
  summary: string;
  pick: (kind: Kind, value: string) => void;
  reset: () => void;
  copyLink: () => Promise<boolean>;
};

const C = createContext<Ctx | null>(null);

export function useClinics(): Ctx {
  const c = useContext(C);
  if (!c) throw new Error("useClinics needs ClinicsProvider");
  return c;
}

export function ClinicsProvider({ children }: { children: ReactNode }) {
  const [picks, setPicks] = useState<Picks>(DEFAULT_PICKS);
  const [rev, setRev] = useState(0);
  const [said, setSaid] = useState("");

  useEffect(() => {
    const id = window.setTimeout(() => setPicks(parsePicks(window.location.search)), 0);
    return () => window.clearTimeout(id);
  }, []);

  const write = useCallback((p: Picks) => {
    const url = `${window.location.pathname}${picksToQuery(p)}${window.location.hash}`;
    window.history.replaceState(null, "", url);
  }, []);

  const label = useCallback((p: Picks) => {
    const type = p.spec || TYPES.find((t) => t.id === p.type)?.label || "General";
    const size = p.size === "any" ? null : SIZES.find((s) => s.id === p.size)?.label;
    const role = p.role === "any" ? null : ROLES.find((r) => r.id === p.role)?.label;
    return [type, size, role].filter(Boolean).join(", ");
  }, []);

  const pick = useCallback((kind: Kind, value: string) => {
    setPicks((cur) => {
      const next: Picks = { ...cur };
      if (kind === "type") {
        if (value.startsWith("spec:")) { next.spec = value.slice(5); next.type = "general"; }
        else { next.spec = ""; next.type = (TYPES.some((t) => t.id === value) ? value : "general") as Picks["type"]; }
      }
      if (kind === "size") next.size = (SIZES.some((s) => s.id === value) ? value : "any") as Picks["size"];
      if (kind === "role") next.role = (ROLES.some((r) => r.id === value) ? value : "any") as Picks["role"];
      write(next);
      setSaid(`Showing ${label(next)}`);
      return next;
    });
    setRev((r) => r + 1);
    trackCta(`${kind}: ${value}`, "clinics filter");
  }, [write, label]);

  const reset = useCallback(() => {
    setPicks(DEFAULT_PICKS);
    write(DEFAULT_PICKS);
    setSaid("Showing General");
    setRev((r) => r + 1);
    trackCta("reset", "clinics filter");
  }, [write]);

  const copyLink = useCallback(async () => {
    trackCta("copy link", "clinics filter");
    try { await navigator.clipboard.writeText(window.location.href); return true; } catch { return false; }
  }, []);

  const value = useMemo<Ctx>(() => ({
    picks, rev,
    isDefault: picks.type === "general" && !picks.spec && picks.size === "any" && picks.role === "any",
    summary: label(picks),
    pick, reset, copyLink,
  }), [picks, rev, pick, reset, copyLink, label]);

  return (
    <C.Provider value={value}>
      {children}
      <p className="cp-live" role="status" aria-live="polite">{said}</p>
      <style>{`.cp-live{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}`}</style>
    </C.Provider>
  );
}

export { SPECIALITIES };
