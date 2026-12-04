import { C } from "./hcData";

/* Plain data and CSS shared by the segment first healthcare pages. Kept out of HnUi, which is a client module, so server components can read it. */

export const BASE = "/solutions/healthcare";

/* Two layers (docs/healthcare-terminology-map.md). Solutions are what visitors see in headings and tabs. Products are what is bought and logged into;
   they appear only in "Powered by" lines and where the offer says what you take. Patient Access & Payments has no page of its own yet, so it
   opens the Bookings product page for now. */
export const SOLUTIONS = [
  { name: "Patient Relationships", mark: "CRM", href: "/solutions/healthcare/clinics", line: "Enquiries, referrals and follow ups, each with a named owner." },
  { name: "Practice Operations", mark: "Practice Management", href: "/solutions/healthcare/clinics", line: "Provider schedules, appointments and visit details." },
  { name: "Patient Engagement", mark: "Campaigns", href: "/solutions/healthcare/clinics", line: "Email and SMS to patient segments." },
  { name: "Patient Access & Payments", mark: "Bookings", href: "/products/bookings/appointments", line: "Online booking, invoices and payments." },
  { name: "Growth and Insights", mark: "Growth and Insights", href: "/solutions/healthcare/clinics", line: "See where enquiries come from and how many become appointments." },
] as const;

export const PRODUCTS = [
  { name: "EVOQ CRM", mark: "CRM", href: "/solutions/healthcare/clinics" },
  { name: "EVOQ Practice Management", mark: "Practice Management", href: "/solutions/healthcare/clinics" },
  { name: "EVOQ Bookings", mark: "Bookings", href: "/products/bookings/appointments" },
  { name: "EVOQ Billing", mark: "Billing", href: "/products/billing" },
  { name: "EVOQ Campaigns", mark: "Campaigns", href: "/solutions/healthcare/clinics" },
] as const;

export const solutionByName = (n: string) => SOLUTIONS.find((a) => a.name === n)!;

export const base = `
  .hn-wrap{max-width:1300px;margin:0 auto;padding:0 24px}
  .hc-wrap{max-width:1300px;margin:0 auto;padding:0 24px}
  .hn-eyebrow{margin:0 0 14px;font-size:13px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:${C.CYAN}}
  .hn-h2{margin:0;letter-spacing:-.02em;font-weight:800;color:${C.NAVY};text-wrap:balance}
  .hn-sub{margin:16px 0 0;font-size:16.5px;line-height:1.7;color:${C.SOFT};font-weight:600;max-width:62ch}
  .hn-btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;padding:14px 26px;border-radius:999px;font-family:inherit;font-size:15px;font-weight:700;text-decoration:none;cursor:pointer;transition:transform .2s,background .2s,box-shadow .2s;white-space:nowrap}
  .hn-btn:hover{transform:translateY(-1px)}
  .hn-btn:focus-visible{outline:3px solid ${C.BLUE};outline-offset:3px}
  .hn-btn.primary{background:${C.BLUE};color:#fff;box-shadow:0 14px 28px -12px rgba(32,100,182,.55)}
  .hn-btn.primary:hover{background:#185596}
  .hn-btn.ghost{background:rgba(255,255,255,.85);color:${C.BLUE};border:1px solid ${C.BLUE}}
  .hn-btn.ghost:hover{background:#fff}
  .hn-btn.white{background:#fff;color:${C.BLUE};box-shadow:0 16px 34px -16px rgba(0,0,0,.45)}
  .hn-btn.white:hover{background:${C.MIST}}
  .hn-btn.outline{background:transparent;color:#fff;border:1px solid rgba(255,255,255,.6)}
  .hn-btn.outline:hover{background:rgba(255,255,255,.1)}
  .hn-chip{display:inline-flex;align-items:center;gap:8px;padding:5px 14px 5px 6px;border-radius:999px;background:#fff;border:1px solid ${C.LINE};font-size:13.5px;font-weight:700;color:${C.NAVY};text-decoration:none;white-space:nowrap;transition:border-color .2s,transform .2s}
  .hn-chip:hover{border-color:${C.BLUE};transform:translateY(-1px)}
  .hn-chip:focus-visible{outline:3px solid ${C.BLUE};outline-offset:2px}

  .hn-close{background:#fff;padding:24px 0 96px}
  .hn-box{position:relative;overflow:hidden;border-radius:36px;padding:72px 64px;background:linear-gradient(135deg,#123B5E,#2064B6 55%,#18B8D1)}
  .hn-ring{position:absolute;border-radius:50%;border:1px solid rgba(255,255,255,.16);pointer-events:none}
  .hn-ring.a{width:460px;height:460px;right:-96px;top:-112px}
  .hn-ring.b{width:300px;height:300px;right:-8px;top:16px}
  .hn-cin{position:relative}
  .hn-note{margin:16px 0 0;font-size:14.5px;line-height:1.6;font-weight:600;color:rgba(255,255,255,.7);max-width:56ch}
  .hn-cbtns{display:flex;flex-wrap:wrap;align-items:center;gap:14px;margin-top:32px}
  .hn-clink{font-size:15px;font-weight:700;color:#fff;text-decoration:none;border-bottom:1px solid rgba(255,255,255,.5);padding-bottom:2px}
  .hn-clink:hover{border-color:#fff}
  .hn-rich{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,.9fr);gap:48px;align-items:center}
  .hn-cph{position:relative;width:100%;max-width:440px;margin:0 auto;height:330px}
  .hn-cdisc{position:absolute;right:-24px;top:-24px;width:120px;height:120px;border-radius:50%;background:rgba(109,204,195,.4)}
  .hn-cimg{position:absolute;inset:0;border-radius:28px 120px 28px 28px;background-size:cover;background-position:50% 30%;box-shadow:0 0 0 6px rgba(255,255,255,.9),0 34px 70px -30px rgba(0,0,0,.6)}
  .hn-cchip{position:absolute;display:inline-flex;align-items:center;gap:8px;padding:9px 16px;border-radius:999px;background:#fff;font-size:12.5px;font-weight:600;color:#31465A;box-shadow:0 16px 34px -16px rgba(0,0,0,.5);white-space:nowrap}
  .hn-cchip i{width:10px;height:10px;border-radius:50%}
  @media (max-width:1000px){.hn-rich{grid-template-columns:1fr}.hn-cph{display:none}}
  @media (max-width:760px){.hn-wrap{padding:0 20px}.hn-box{padding:44px 24px;border-radius:26px}.hn-close{padding-bottom:64px}.hn-ring{display:none}}
  @media (prefers-reduced-motion:reduce){.hn-btn,.hn-chip{transition:none}}
`;

/* Hero, section, card, row and speciality styles used by the audience pages. */
export const pageCss = `
  .hn-hero{padding:56px 0 72px}
  .hn-hg{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(0,.95fr);gap:56px;align-items:center}
  .hn-h1{margin:0;font-family:var(--font-display),system-ui,sans-serif;font-size:40px;font-weight:800;line-height:1.14;letter-spacing:-.02em;color:${C.NAVY};text-wrap:balance}
  .hn-hp{margin:20px 0 0;max-width:560px;font-size:17px;line-height:1.65;color:${C.SOFT}}
  .hn-hb{display:flex;flex-wrap:wrap;gap:14px;margin-top:32px}
  .hn-hph{display:block;aspect-ratio:5 / 4;border-radius:32px;background-size:cover;background-position:50% 40%;box-shadow:0 0 0 8px rgba(255,255,255,.7),0 40px 70px -40px rgba(16,42,67,.6)}

  .hn-sec{background:#fff;padding:88px 0}
  .hn-three{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px;margin-top:44px}
  .hn-card{display:flex;flex-direction:column;padding:28px 26px 26px;border-radius:24px;background:${C.TINT};border:1px solid ${C.LINE}}
  .hn-num{font-family:var(--font-display),system-ui,sans-serif;font-size:15px;font-weight:800;letter-spacing:.04em;color:${C.BLUE}}
  .hn-card h3{margin:14px 0 0;font-family:var(--font-display),system-ui,sans-serif;font-size:21px;font-weight:700;letter-spacing:-.01em;line-height:1.3;color:${C.NAVY}}
  .hn-card p{margin:10px 0 0;font-size:15.5px;line-height:1.7;color:${C.SOFT}}
  .hn-cc{display:flex;flex-wrap:wrap;gap:8px;margin-top:auto;padding-top:22px}

  .hn-plat{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:56px;align-items:center;padding:56px;border-radius:36px;background:linear-gradient(135deg,#F1F7FD,#D6E7F9);box-shadow:inset 0 0 0 1px rgba(16,42,67,.06)}
  .hn-pn{margin:18px 0 0;font-size:14.5px;line-height:1.6;font-weight:600;color:${C.NAVY};max-width:52ch}
  .hn-pr{display:grid;gap:10px}
  .hn-app{display:flex;align-items:center;gap:16px;padding:14px 18px;border-radius:18px;background:#fff;border:1px solid rgba(16,42,67,.08);text-decoration:none;transition:transform .2s,border-color .2s,box-shadow .2s}
  .hn-app:hover{transform:translateX(3px);border-color:${C.BLUE};box-shadow:0 18px 32px -24px rgba(16,42,67,.5)}
  .hn-app:focus-visible{outline:3px solid ${C.BLUE};outline-offset:2px}
  .hn-app > span{flex:1;min-width:0;display:grid;gap:2px}
  .hn-app b{font-family:var(--font-display),system-ui,sans-serif;font-size:16.5px;font-weight:700;color:${C.NAVY}}
  .hn-app small{font-size:13.5px;line-height:1.5;color:${C.SOFT}}
  .hn-app svg:last-child{flex:none;color:${C.BLUE}}

  .hn-rows{margin-top:40px;border-bottom:1px solid ${C.LINE}}
  .hn-row{display:grid;grid-template-columns:48px minmax(0,1fr) auto;gap:20px;align-items:center;padding:24px 8px 24px 4px;border-top:1px solid ${C.LINE}}
  .hn-rn{font-family:var(--font-display),system-ui,sans-serif;font-size:15px;font-weight:800;letter-spacing:.04em;color:${C.BLUE}}
  .hn-row b{font-family:var(--font-display),system-ui,sans-serif;font-size:20px;font-weight:700;letter-spacing:-.01em;line-height:1.3;color:${C.NAVY}}
  .hn-rc{display:flex;flex-wrap:wrap;gap:8px;justify-content:flex-end}

  .hn-spec{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:20px;margin-top:44px}
  .hn-sc{grid-column:span 2}
  .hn-sc:nth-child(n+4){grid-column:span 3}
  .hn-sc:nth-child(n+4) .hn-sph{height:200px}
  .hn-sc{display:flex;flex-direction:column;border-radius:24px;overflow:hidden;background:#fff;border:1px solid ${C.LINE}}
  .hn-sph{display:block;height:170px;background-size:cover}
  .hn-sb{display:flex;flex-direction:column;flex:1;padding:22px 22px 24px}
  .hn-sb h3{margin:0;font-family:var(--font-display),system-ui,sans-serif;font-size:19px;font-weight:700;color:${C.NAVY}}
  .hn-sb p{margin:8px 0 0;font-size:15px;line-height:1.65;color:${C.SOFT}}
  .hn-more{margin-top:12px;font-size:14px;font-weight:700;color:${C.BLUE};text-decoration:none}
  .hn-more:hover{text-decoration:underline}
  .hn-sbtn{margin-top:auto;align-self:flex-start;padding:10px 18px;font-size:14px}
  .hn-sb .hn-sbtn{margin-top:18px}
  .hn-sb p + .hn-sbtn,.hn-sb .hn-more + .hn-sbtn{margin-top:18px}

  @media (max-width:1000px){
    .hn-hg{grid-template-columns:1fr;gap:36px}.hn-h1{font-size:34px}
    .hn-three{grid-template-columns:repeat(2,minmax(0,1fr))}
    .hn-spec{grid-template-columns:repeat(2,minmax(0,1fr))}
    .hn-sc,.hn-sc:nth-child(n+4){grid-column:auto}
    .hn-sc:last-child{grid-column:1 / -1}
    .hn-sc:nth-child(n+4) .hn-sph{height:170px}
    .hn-plat{grid-template-columns:1fr;gap:36px;padding:40px 32px}
  }
  @media (max-width:760px){
    .hn-hero{padding:36px 0 48px}.hn-h1{font-size:27px}.hn-hp{font-size:16px}
    .hn-sec{padding:56px 0}
    .hn-three,.hn-spec{grid-template-columns:1fr}
    .hn-sc:last-child{grid-column:auto}
    .hn-plat{padding:28px 20px;border-radius:26px}
    .hn-row{grid-template-columns:34px minmax(0,1fr);gap:6px 12px;padding:20px 0}
    .hn-rc{grid-column:2;justify-content:flex-start;margin-top:8px}
    .hn-row b{font-size:18px}
    .hn-sph{height:150px}
  }
  @media (prefers-reduced-motion:reduce){.hn-app{transition:none}}
`;

/* Numbered steps and the platform or individual apps cards, used on the router and the hospitals page. */
export const stepsCss = `
  .hn-steps{list-style:none;margin:40px 0 0;padding:0;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px}
  .hn-steps li{position:relative;padding:24px 24px 26px;border-radius:22px;background:#fff;border:1px solid ${C.LINE}}
  .hn-sn{display:inline-flex;align-items:center;justify-content:center;width:34px;height:34px;border-radius:50%;background:${C.BLUE};color:#fff;font-size:15px;font-weight:700}
  .hn-steps b{display:block;margin-top:16px;font-family:var(--font-display),system-ui,sans-serif;font-size:21px;font-weight:700;color:${C.NAVY}}
  .hn-steps p{margin:8px 0 0;font-size:15.5px;line-height:1.65;color:${C.SOFT}}
  .hn-ways{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:20px;margin-top:40px}
  .hn-way{display:flex;flex-direction:column;padding:30px 28px;border-radius:24px;background:#fff;border:1px solid ${C.LINE}}
  .hn-way h3{margin:0;font-family:var(--font-display),system-ui,sans-serif;font-size:22px;font-weight:700;color:${C.NAVY}}
  .hn-way p{margin:10px 0 0;font-size:16px;line-height:1.65;color:${C.SOFT}}
  .hn-wfoot{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:18px;margin-top:28px}
  .hn-wfoot p{margin:0;font-size:15.5px;line-height:1.6;font-weight:600;color:${C.NAVY};max-width:58ch}
  @media (max-width:1000px){.hn-steps{grid-template-columns:1fr}.hn-ways{grid-template-columns:1fr}}
`;
