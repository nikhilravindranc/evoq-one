import Image from "next/image";
import type { ReactNode } from "react";
import { Ico, type IconName } from "./HnIcons";
import { Demo, Arrow } from "./HnUi";
import { TodayScreen } from "./HnScreens";
import { ConversionScreen, EnquiriesBoardScreen, CampaignsScreen, OnlineBookingScreen } from "./HnScreensMore";
import { SOLUTIONS_PAGE } from "./hnImages";
import { T, SURFACE } from "./hnTheme";
import { C } from "./hcData";

/* The Solutions page (docs/healthcare-landing-plan.md, section 4a): hero, the five solutions at a glance, five anchored sections that alternate
   text and screen, then the shared Connected section and closing (added by the route). Each solution has an anchor a salesperson can send
   (for example #patient-engagement). Solutions are named here; products are not. Copy follows docs/healthcare-main-page-copy.md. */

type Sol = { id: string; name: string; ic: IconName; line: string; points: string[]; img: number; shape: "wide" | "tall"; screens: () => ReactNode; tint: string };

const SOLS: Sol[] = [
  {
    id: "patient-relationships", name: "Patient Relationships", ic: "message", line: "Enquiries, referrals and follow ups, with a named owner.",
    points: ["Record enquiries from any source in a list, a board or a flow", "Move enquiries from new to appointment booked, with an owner and a next follow up", "Set follow ups by type with due dates", "Record referrals with their source and the next step"],
    img: 1, shape: "wide", screens: () => <EnquiriesBoardScreen />, tint: SURFACE.cardBlueSand,
  },
  {
    id: "practice-operations", name: "Practice Operations", ic: "clock", line: "Provider schedules, appointments and visit details.",
    points: ["Schedule by day, week, provider and room", "Track patient flow from scheduled to completed", "Watch the needs attention list for overdue follow ups, cancellations, no shows and gaps", "Open visit details and care history on the patient record", "Manage team roles and permissions, forms and consent, and inventory with low stock alerts"],
    img: 2, shape: "tall", screens: () => <TodayScreen />, tint: SURFACE.cardMintBlue,
  },
  {
    id: "patient-engagement", name: "Patient Engagement", ic: "bell", line: "Email and SMS to patient segments.",
    points: ["Plan email and SMS campaigns by audience", "Check who is eligible before you schedule", "Send campaigns to people who agreed to hear from you", "Review a list of patients due back, prepared by the Recall agent", "Send reminders and messages through your own email or SMS provider"],
    img: 3, shape: "tall", screens: () => <CampaignsScreen />, tint: SURFACE.cardPeachBlue,
  },
  {
    id: "patient-access-payments", name: "Patient Access & Payments", ic: "card", line: "Online booking, invoices and payments.",
    points: ["Publish a booking page with your services, providers and rules", "Embed the booking page on your website", "See bookings in Calendar and Patients", "Raise invoices, record payments and track balances", "Add online payments on top of invoices"],
    img: 4, shape: "wide", screens: () => <OnlineBookingScreen />, tint: SURFACE.cardBlue,
  },
  {
    id: "growth-and-insights", name: "Growth and Insights", ic: "chart", line: "See where enquiries come from and how many become appointments.",
    points: ["Read reports for the clinic, patients, acquisition, services, capacity and financials", "Compare enquiry to appointment conversion by source and service", "Check the note under a figure for how it is worked out", "Filter by date range and location"],
    img: 5, shape: "wide", screens: () => <ConversionScreen />, tint: SURFACE.cardBlueSand,
  },
];

export function HnSolutionsHero() {
  return (
    <section id="overview" className="sph">
      <style>{heroCss}</style>
      <div className="sph-wrap">
        <div className="sph-card">
          <div className="sph-copy">
            <p className="sph-eyebrow">Solutions</p>
            <h1>Healthcare solutions that work as a platform or on their own.</h1>
            <p className="sph-sub">Add the parts your clinic or hospital needs: patient relationships, practice operations, engagement, online booking and payments, and reporting.</p>
            <div className="sph-btns">
              <Demo where="hero, solutions page" />
              <a href="#solutions-list" className="hn-btn ghost">Browse solutions<Arrow /></a>
            </div>
          </div>
          <div className="sph-vis" role="img" aria-label="A doctor in a white coat with folded arms, with a card for an online booking page and a figure for enquiries that became appointments">
            <svg width="0" height="0" aria-hidden="true" focusable="false"><defs><clipPath id="sph-clip" clipPathUnits="objectBoundingBox"><path d="M0.05,0.58 C-0.01,0.34 0.12,0.05 0.5,0.02 C0.84,-0.01 1,0.17 0.99,0.5 L0.99,0.93 Q0.99,1 0.92,1 L0.12,1 Q0.05,1 0.05,0.93 Z" /></clipPath></defs></svg>
            <div className="sph-clip">
              <Image src="/healthcare/hn/sol-hero-cutout.webp" alt="" width={1400} height={1795} priority unoptimized className="sph-cut" />
            </div>
            <span className="sph-badge" aria-hidden="true"><Ico n="chart" size={22} /></span>
            <div className="sph-pc">
              <span className="sph-pci"><Image src="/healthcare/hn/sol-hero-portrait.webp" alt="" fill sizes="220px" unoptimized style={{ objectFit: "cover", objectPosition: "62% 38%" }} /></span>
              <span className="sph-pcc">Booking pages, invoices and payments.</span>
            </div>
            <div className="sph-pill"><i>18%</i><span><b>Enquiry to appointment</b><small>Marketing Insights</small></span></div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function HnSolutionsPage() {
  return (
    <section id="solutions-list" className="sp-list scroll-mt-4" aria-label="The solutions">
      <style>{css}</style>
      <div className="hn-wrap">
        {SOLS.map((s, n) => {
          const img = SOLUTIONS_PAGE[s.img];
          return (
            <article key={s.id} id={s.id} className={`sp-box scroll-mt-6${n % 2 ? " alt rev" : ""}`}>
              <div className="sp-panel">
                <div className="sp-text">
                  <div className="sp-title"><span><Ico n={s.ic} size={22} /></span><h2>{s.name}</h2></div>
                  <p className="sp-line">{s.line}</p>
                  <ul>{s.points.map((pt) => <li key={pt}><span><Ico n="tick" size={14} sw={3} /></span>{pt}</li>)}</ul>
                </div>
                {s.shape === "wide" ? (
                  <div className="sp-vis wide" style={{ backgroundImage: `url(${img.src})`, backgroundPosition: img.pos }}>
                    <span className="sp-scrim" aria-hidden="true" />
                    <div className="sp-screen">{s.screens()}</div>
                  </div>
                ) : (
                  <div className="sp-vis tall" style={{ background: s.tint }}>
                    <div className="sp-ph"><Image src={img.src} alt="" fill sizes="(max-width:900px) 40vw, 260px" unoptimized style={{ objectFit: "cover", objectPosition: img.pos }} /></div>
                    <div className="sp-screen">{s.screens()}</div>
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

const heroCss = `
  .sph{padding:24px 0 80px;min-height:max(520px, calc(100svh - 150px));display:flex;align-items:center}
  .sph-wrap{width:100%;max-width:1300px;margin:0 auto;padding:0 24px}
  .sph-card{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(0,.95fr);gap:48px;align-items:center}
  .sph-eyebrow{margin:0 0 14px;font-size:13px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:${T.blue}}
  .sph-copy h1{margin:0;font-family:var(--font-display),system-ui,sans-serif;font-size:clamp(34px,4vw,54px);line-height:1.08;letter-spacing:-.02em;font-weight:800;color:${T.navy};max-width:19ch;text-wrap:balance}
  .sph-sub{margin:22px 0 0;max-width:50ch;font-size:18px;line-height:1.65;color:${T.soft}}
  .sph-btns{display:flex;flex-wrap:wrap;gap:12px;margin-top:32px}
  .sph-vis{position:relative;justify-self:end;width:min(500px,100%);aspect-ratio:500/560}
  .sph-clip{position:absolute;inset:0;clip-path:url(#sph-clip);background:linear-gradient(160deg,#CFE6F7,#BFE8E2 70%,#DDF5F0)}
  .sph-cut{position:absolute;left:50%;bottom:0;height:92%;width:auto;transform:translateX(-50%)}
  .sph-badge{position:absolute;left:3%;top:9%;display:grid;place-items:center;width:58px;height:58px;border-radius:50%;background:${T.blue};color:#fff;box-shadow:0 14px 28px rgba(32,100,182,.4)}
  .sph-pc{position:absolute;left:-36px;bottom:5%;width:176px;padding:6px 6px 12px;border-radius:22px;background:#fff;box-shadow:0 22px 44px -16px rgba(16,42,67,.35)}
  .sph-pci{position:relative;display:block;aspect-ratio:1/1;border-radius:16px;overflow:hidden}
  .sph-pcc{display:block;margin:10px 6px 0;font-size:12.5px;line-height:1.4;font-weight:600;color:${T.slate};text-align:center}
  .sph-pill{position:absolute;right:-18px;bottom:11%;display:flex;align-items:center;gap:12px;padding:10px 20px 10px 10px;border-radius:999px;background:${T.navy};color:#fff;box-shadow:0 20px 40px -14px rgba(16,42,67,.55)}
  .sph-pill i{display:grid;place-items:center;width:46px;height:46px;border-radius:50%;background:#8FE3D4;color:${T.navy};font-style:normal;font-weight:800;font-size:15px}
  .sph-pill span{display:grid;line-height:1.3}.sph-pill b{font-size:13.5px}.sph-pill small{font-size:11.5px;color:rgba(255,255,255,.65)}
  @media (max-width:1000px){
    .sph{padding:12px 0 56px;min-height:0;display:block}
    .sph-wrap{padding:0 20px}
    .sph-card{grid-template-columns:1fr;gap:36px}
    .sph-vis{justify-self:center}
  }
  @media (max-width:520px){
    .sph-btns .hn-btn{width:100%}
    .sph-pc{left:-6px;width:140px}
    .sph-pill{right:-6px;padding:8px 14px 8px 8px}
    .sph-pill i{width:38px;height:38px;font-size:13px}
    .sph-pill b{font-size:12px}
  }
`;

const css = `
  .sp-list{background:#fff;padding:48px 0 0}
  .sp-list .hn-wrap{display:grid;gap:28px}
  .sp-box{padding:44px 48px;border-radius:36px;background:${SURFACE.panel};box-shadow:inset 0 0 0 1px rgba(16,42,67,.06)}
  .sp-box.alt{background:${SURFACE.mist}}
  .sp-panel{display:grid;grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr);gap:48px;align-items:center}
  .sp-box.rev .sp-panel{grid-template-columns:minmax(0,1.2fr) minmax(0,.8fr)}
  .sp-box.rev .sp-text{order:2}
  .sp-title{display:flex;align-items:center;gap:12px}
  .sp-title > span{display:flex;align-items:center;justify-content:center;width:44px;height:44px;border-radius:13px;background:#E6F0FD;color:${C.BLUE}}
  .sp-title h2{margin:0;font-family:var(--font-display),system-ui,sans-serif;font-weight:800;letter-spacing:-.02em;color:${C.NAVY}}
  .hs-root .sp-title h2{font-size:30px!important;line-height:1.2!important}
  .sp-text p.sp-line{margin:16px 0 0;font-size:18px;line-height:1.6;font-weight:600;color:${C.NAVY}}
  .sp-text ul{list-style:none;margin:24px 0 0;padding:0;display:grid;gap:13px}
  .sp-text li{display:flex;align-items:flex-start;gap:12px;font-size:16px;line-height:1.55;color:${C.INK}}
  .sp-text li > span{flex:none;display:flex;align-items:center;justify-content:center;width:22px;height:22px;margin-top:2px;border-radius:50%;background:${C.BLUE};color:#fff}
  .sp-vis{position:relative;border-radius:36px;overflow:hidden;isolation:isolate;box-shadow:0 0 0 1px rgba(16,42,67,.06)}
  .sp-vis.wide{display:grid;place-items:center;padding:36px 28px;background-size:cover}
  .sp-scrim{position:absolute;inset:0;z-index:-1;background:linear-gradient(135deg,rgba(238,246,255,.3),rgba(225,242,247,.12))}
  .sp-vis.wide .sp-screen{width:100%;max-width:640px;display:grid;gap:16px}
  .sp-vis.tall{display:grid;align-items:center;padding:28px 24px 28px 28px}
  .sp-ph{position:absolute;left:28px;top:28px;bottom:28px;width:27%;border-radius:26px;overflow:hidden;box-shadow:0 24px 44px -24px rgba(16,42,67,.45)}
  .sp-vis.tall .sp-screen{position:relative;z-index:1;margin-left:17%;min-width:0}
  /* each screen shows its essentials so the sections stay a steady height */
  .sp-screen .sk-card.second{display:none}
  .sp-screen .sk-filters,.sp-screen .sk-tabs,.sp-screen .sk-stats,.sp-screen .sk-figs small,.sp-screen .sk-head small,.sp-screen .sk-qs .sk-sub{display:none}
  .sp-screen .sk-qs .sk-q:nth-of-type(n+2){display:none}
  .sp-screen .sk-rows li:nth-child(n+5),.sp-screen .sk-inv li:nth-child(n+4){display:none}
  .sp-screen .sk-more{display:none}
  /* each screen keeps its essentials, so the boxes stay a similar height */
  #practice-operations .sp-screen .sk-att{display:none}
  #practice-operations .sp-screen .sk-rows li:nth-child(n+4){display:none}
  #patient-engagement .sp-screen .sk-camp li:nth-child(n+3){display:none}
  #patient-engagement .sp-screen .sk-note{display:none}
  #patient-access-payments .sp-screen .sk-stack .sk-panel:nth-child(2){display:none}
  #growth-and-insights .sp-screen .sk-two.eq{grid-template-columns:1fr}
  #growth-and-insights .sp-screen .sk-two.eq .sk-panel:nth-child(2){display:none}
  #growth-and-insights .sp-screen .sk-tbl tbody tr:nth-child(n+4){display:none}
  #growth-and-insights .sp-screen .sk-tbl td{padding-top:2px;padding-bottom:2px}
  #growth-and-insights .sp-screen .sk-tbl th{padding-top:4px;padding-bottom:4px}
  #patient-access-payments .sp-screen .sk-svc li:nth-child(n+5){display:none}

  @media (max-width:1100px){
    .sp-box{padding:32px 28px}
    .sp-panel,.sp-box.rev .sp-panel{grid-template-columns:1fr;gap:32px}
    .sp-box.rev .sp-text{order:0}
  }
  @media (max-width:700px){
    .sp-box{padding:24px 14px;border-radius:26px}
    .sp-list .hn-wrap{gap:20px}
    .hs-root .sp-title h2{font-size:25px!important}
    .sp-vis{border-radius:26px}
    .sp-vis.wide{padding:18px 8px}
    .sp-vis.tall{padding:18px 8px}
    .sp-ph{position:relative;left:auto;top:auto;bottom:auto;width:auto;aspect-ratio:16/10;margin:0 8px}
    .sp-vis.tall .sp-screen{margin:-24px 0 0}
  }
`;
