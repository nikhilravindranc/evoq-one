import { C } from "./hcData";
import { Ico, type IconName } from "./HnIcons";
import { Head } from "./HnUi";

/* The outcomes section of the main page. All content is audience neutral. (The patient journey is in HnJourney.tsx.) The cards carry no text link:
   each is a card that opens the Solutions section and selects the solution behind it. */

/* Result-led titles that do not start with "Patient" or "Practice" (so they cannot be mistaken for solution names). The older names stay inside the
   descriptions for search. "sol" lists the solution tabs behind each outcome, first one selected: 0 Patient Relationships, 1 Practice Operations,
   2 Patient Engagement, 3 Patient Access & Payments, 4 Growth and Insights. */
const OUTCOMES: { t: string; d: string; ic: IconName; ink: string; tile: string; sol: number[] }[] = [
  { t: "Turn enquiries into appointments.", d: "Improve patient acquisition by recording where patients come from and assigning an owner to the next step.", ic: "userplus", ink: "#2064B6", tile: "#E8F1FA", sol: [0, 2, 3] },
  { t: "Keep patients coming back.", d: "Strengthen patient retention with follow ups that have due dates, recalls for patients due back and campaigns to people who agreed to hear from you.", ic: "heart", ink: "#2F8A7F", tile: "#E7F7F5", sol: [0, 2] },
  { t: "Run a smoother day.", d: "Raise practice efficiency by coordinating appointments, providers, services and daily activity.", ic: "calendar", ink: "#0E8FA5", tile: "#E5F8FB", sol: [1, 3] },
  { t: "Book online and track invoices.", d: "Patients choose an open slot on a page that follows your rules, and your team raises invoices and records payments.", ic: "card", ink: "#31465A", tile: "#EAEFF3", sol: [3, 1] },
  { t: "Follow referrals to the first visit.", d: "Record the source and the next step, then track the patient to a booked appointment.", ic: "visit", ink: "#5B4BD5", tile: "#ECE8FB", sol: [0, 1] },
  { t: "Spot the sources that bring patients.", d: "Read how enquiries convert to appointments, by service and by where they came from.", ic: "chart", ink: "#0F766E", tile: "#DDF5F0", sol: [4, 0, 2] },
];

export function Outcomes() {
  return (
    <section id="outcomes" className="hn-sec scroll-mt-24" style={{ background: C.TINT }}>
      <style>{css}</style>
      <div className="hn-wrap">
        <Head eyebrow="Healthcare outcomes" title="Grow patient numbers and organize the day." />
        <div className="hn-ob">
          {OUTCOMES.map((o) => (
            <a key={o.t} href="#solutions" data-solutions={o.sol.join(",")} className="hn-oc" style={{ ["--oc" as string]: o.ink }}>
              <span className="hn-oi" style={{ background: o.tile, color: o.ink }}><Ico n={o.ic} size={22} /></span>
              <h3>{o.t}</h3>
              <p>{o.d}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

const css = `
  .hn-ob{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px;margin-top:44px}
  .hn-oc{display:flex;flex-direction:column;padding:28px 26px 30px;border-radius:22px;background:#fff;border:1px solid ${C.LINE};text-decoration:none;transition:transform .25s,box-shadow .25s,border-color .25s}
  .hn-oc:hover{transform:translateY(-4px);border-color:var(--oc);box-shadow:0 24px 50px -26px rgba(49,70,90,.35)}
  .hn-oc:focus-visible{outline:3px solid ${C.BLUE};outline-offset:3px}
  .hn-oi{display:flex;align-items:center;justify-content:center;width:48px;height:48px;border-radius:14px}
  .hn-oc h3{margin:20px 0 0;font-family:var(--font-display),system-ui,sans-serif;font-weight:700;color:${C.NAVY}}
  .hs-root .hn-oc h3{font-size:21px!important;line-height:1.3!important}
  .hn-oc p{margin:12px 0 0;flex:1;font-size:14.5px;line-height:1.65;color:${C.SOFT}}
  @media (max-width:980px){.hn-ob{grid-template-columns:repeat(2,minmax(0,1fr))}}
  @media (max-width:600px){.hn-ob{grid-template-columns:1fr}}
  @media (prefers-reduced-motion:reduce){.hn-oc{transition:none}}
`;
