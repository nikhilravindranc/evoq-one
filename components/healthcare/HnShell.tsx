import type { ReactNode } from "react";
import Link from "next/link";
import { Topbar } from "@/components/hero/Topbar";
import { HeroShell } from "@/components/shared/HeroShell";
import { Footer } from "@/components/sections/Footer";
import { EnquiryModal } from "@/components/manufacturing/EnquiryModal";
import { HealthcareLogo } from "./HealthcareLogo";
import { Demo } from "./HnUi";
import { BASE, base } from "./hnData";

/* The frame every page of the segment first microsite shares: header, sub menu (Overview, For clinics, For hospitals, Request a demo), the
   page's hero, its body, the enquiry form and the footer. */

const MENU = [
  { key: "overview", name: "Overview", href: BASE },
  { key: "clinics", name: "For clinics", href: `${BASE}/clinics` },
  { key: "hospitals", name: "For hospitals", href: `${BASE}/hospitals` },
] as const;

export function HnShell({ active, hero, children, segments, segmentLabel = "Type of organization" }: { active: (typeof MENU)[number]["key"]; hero: ReactNode; children: ReactNode; segments: string[]; segmentLabel?: string }) {
  return (
    <div className="hs-root" style={{ minHeight: "100vh", background: "var(--white)", fontFamily: "var(--font-sans), system-ui, sans-serif" }}>
      <EnquiryModal eyebrow="EVOQ Healthcare" segments={segments} segmentLabel={segmentLabel} placeholder="Tell us how you work today..." accent="#31465A" accentSoft="#2064B6" />
      <style>{base + nav}</style>
      <HeroShell bg={{ background: "linear-gradient(180deg,#F1F5F7 0%,#F8FAFB 100%)" }} topbar={<Topbar darkCTA={false} light ctaColor="#18B8D1" />}>
        <div className="hn-nav">
          <div className="hn-navin">
            <Link href={BASE} className="shrink-0 no-underline"><HealthcareLogo /></Link>
            <nav aria-label="Healthcare" className="hn-menu">
              {MENU.map((m) => (
                <Link key={m.key} href={m.href} className={`hn-mi${m.key === active ? " on" : ""}`} aria-current={m.key === active ? "page" : undefined}>{m.name}</Link>
              ))}
            </nav>
            <Demo where="sub menu" className="hn-navbtn" />
          </div>
        </div>
        {hero}
      </HeroShell>
      {children}
      <Footer background="#1F62B3" />
    </div>
  );
}

const nav = `
  .hn-nav{border-bottom:1px solid rgba(16,42,67,.08)}
  .hn-navin{max-width:1300px;margin:0 auto;padding:10px 24px 10px 24px;display:flex;align-items:center;gap:28px}
  .hn-menu{display:flex;align-items:center;gap:4px;min-width:0;overflow-x:auto;scrollbar-width:none}
  .hn-menu::-webkit-scrollbar{display:none}
  .hn-mi{position:relative;white-space:nowrap;padding:10px 16px;border-radius:999px;font-size:14px;font-weight:500;color:#64748B;text-decoration:none;transition:background .2s,color .2s}
  .hn-mi:hover{background:#F1F5F7;color:#31465A}
  .hn-mi.on{color:#31465A;font-weight:700}
  .hn-mi.on::after{content:"";position:absolute;left:16px;right:16px;bottom:-11px;height:2.5px;border-radius:2px;background:#2064B6}
  .hn-navbtn{margin-left:auto;padding:9px 18px;font-size:13.5px}
  @media (max-width:760px){
    .hn-navin{padding:8px 20px;gap:12px;flex-wrap:wrap}
    .hn-menu{order:3;width:100%}
    .hn-navbtn{padding:8px 14px}
    .hn-mi.on::after{bottom:0}
  }
`;
