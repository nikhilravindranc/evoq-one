"use client";

import { createContext, useContext, useSyncExternalStore } from "react";

/* Small pieces shared by the ConfigX sections: an icon from a Phosphor path, the demo button and the demo form hook. */

export const SEND = "M231.4,44.34s0,.1,0,.15l-58.2,191.94a15.88,15.88,0,0,1-14,11.51q-.69.06-1.38.06a15.86,15.86,0,0,1-14.42-9.15L107,164.15a4,4,0,0,1,.77-4.58l57.92-57.92a8,8,0,0,0-11.31-11.31L96.43,148.26a4,4,0,0,1-4.58.77L17.08,112.64a16,16,0,0,1,2.49-29.8l191.94-58.2.15,0A16,16,0,0,1,231.4,44.34Z";
export const ARROW = "M224.49,136.49l-72,72a12,12,0,0,1-17-17L187,140H40a12,12,0,0,1,0-24H187L135.51,64.48a12,12,0,0,1,17-17l72,72A12,12,0,0,1,224.49,136.49Z";
export const CHECK = "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm45.66,85.66-56,56a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32Z";

export function Glyph({ d, size = 16, fill = "currentColor" }: { d: string; size?: number; fill?: string }) {
  return <svg width={size} height={size} viewBox="0 0 256 256" fill={fill} aria-hidden="true"><path d={d} /></svg>;
}

export const DemoCtx = createContext<(location: string) => void>(() => {});
export const useConfigxDemo = () => useContext(DemoCtx);

/* Request a demo: the yellow button with the dark send square, as on the live page. */
export function DemoButton({ where, label }: { where: string; label: string }) {
  const open = useConfigxDemo();
  return (
    <button type="button" className="cf-demo" onClick={() => open(where)}>
      <b>{label}</b>
      <i><Glyph d={SEND} fill="#FFD400" /></i>
    </button>
  );
}

export function Eyebrow({ children }: { children: string }) {
  return <div className="cf-eye"><i /><span>{children}</span></div>;
}

/* True when the visitor asks for less motion. */
const still = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const subStill = (cb: () => void) => {
  const m = window.matchMedia("(prefers-reduced-motion: reduce)");
  m.addEventListener("change", cb);
  return () => m.removeEventListener("change", cb);
};
export const useStill = () => useSyncExternalStore(subStill, still, () => false);
