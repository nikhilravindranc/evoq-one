import type { CSSProperties, ReactNode } from "react";
import { Topbar } from "@/components/hero/Topbar";
import { HeroShell } from "@/components/shared/HeroShell";
import { Footer } from "@/components/sections/Footer";
import { HnEnquiry } from "./HnForm";
import { HnHeader } from "./HnHeader";
import { HnStickyNav } from "./HnStickyNav";
import { base } from "./hnData";

/* The frame every page of the segment first microsite shares: header with one call to action ("Request a demo", which opens the healthcare
   form), the Healthcare menu (HnHeader, the same on every page), the page's hero, its body and the footer. */

export function HnShell({ hero, children, segments, segmentLabel = "Type of organization", heroBg }: { hero: ReactNode; children: ReactNode; segments: string[]; segmentLabel?: string; heroBg?: CSSProperties }) {
  /* The menu row under the site header, used in the hero and again in the sticky copy. */
  const menu = <HnHeader />;
  return (
    <div className="hs-root" style={{ minHeight: "100vh", background: "var(--white)", fontFamily: "var(--font-sans), system-ui, sans-serif" }}>
      <HnEnquiry segments={segments} segmentLabel={segmentLabel} placeholder="Tell us how you work today..." />
      <style>{base + navCss}</style>
      <HeroShell bg={heroBg ?? { background: "linear-gradient(180deg,#F1F5F7 0%,#F8FAFB 100%)" }} topbar={<Topbar darkCTA={false} light ctaColor="#2064B6" enquiry ctaLabel="Request a demo" />}>
        <div className="hn-nav">
          <div className="hn-navin">{menu}</div>
        </div>
        {hero}
      </HeroShell>
      <HnStickyNav>{menu}</HnStickyNav>
      {children}
      <Footer background="#1F62B3" />
    </div>
  );
}

const navCss = `
  .hn-nav{position:relative;border-bottom:1px solid rgba(16,42,67,.08)}
  .hn-navin{max-width:1300px;margin:0 auto;padding:10px 24px;display:flex;align-items:center;gap:28px}
  .hn-menu{display:flex;align-items:center;gap:4px;min-width:0;overflow-x:auto;scrollbar-width:none}
  .hn-menu::-webkit-scrollbar{display:none}
  .hn-mi{position:relative;white-space:nowrap;padding:10px 16px;border-radius:999px;font-size:14px;font-weight:500;color:#64748B;text-decoration:none;transition:background .2s,color .2s}
  .hn-mi:hover{background:#F1F5F7;color:#31465A}
  .hn-mi:focus-visible{outline:3px solid #2064B6;outline-offset:2px}
  .hn-mi.on{color:#31465A;font-weight:700}
  .hn-mi.on::after{content:"";position:absolute;left:16px;right:16px;bottom:-11px;height:2.5px;border-radius:2px;background:#2064B6}
  @media (max-width:760px){
    .hn-navin{padding:8px 20px;gap:12px;flex-wrap:wrap}
    .hn-mi.on::after{bottom:0}
  }
`;
