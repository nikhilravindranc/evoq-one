"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { HealthcareLogo } from "./HealthcareLogo";
import { HnMenu, type MenuKey } from "./HnMenu";
import { BASE } from "./hnData";

/* The Healthcare menu stays in reach while the page scrolls. The menu in the hero stays where it is; once it scrolls out of view, this compact
   copy slides in at the top of the window and slides out again when the visitor returns to the top. While hidden it is inert, so keyboard and
   screen reader users meet one menu, not two. */

export function HnStickyNav({ active }: { active: MenuKey }) {
  const [on, setOn] = useState(false);

  useEffect(() => {
    const target = document.querySelector(".hn-nav");
    if (!target || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([e]) => setOn(!e.isIntersecting && e.boundingClientRect.bottom < 0), { threshold: 0 });
    io.observe(target);
    return () => io.disconnect();
  }, []);

  return (
    <div className={`hn-sticky${on ? " on" : ""}`} aria-hidden={!on} inert={!on}>
      <style>{css}</style>
      <div className="hn-navin">
        <Link href={BASE} className="hn-sticky-logo shrink-0 no-underline"><HealthcareLogo /></Link>
        <HnMenu active={active} />
      </div>
    </div>
  );
}

const css = `
  .hn-sticky{position:fixed;top:0;left:0;right:0;z-index:60;background:rgba(255,255,255,.94);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);border-bottom:1px solid rgba(16,42,67,.08);box-shadow:0 12px 30px -22px rgba(16,42,67,.4);transform:translateY(-110%);visibility:hidden;transition:transform .28s ease,visibility 0s .28s}
  .hn-sticky.on{transform:none;visibility:visible;transition:transform .28s ease}
  @media (max-width:760px){.hn-sticky-logo{display:none}.hn-sticky .hn-navin{padding:6px 20px}}
  @media (prefers-reduced-motion:reduce){.hn-sticky,.hn-sticky.on{transition:none}}
`;
