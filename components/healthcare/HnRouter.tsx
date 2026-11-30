import { C } from "./hcData";
import { HnShell } from "./HnShell";
import { Close } from "./HnUi";
import { BASE, pageCss } from "./hnData";
import { Journey, Outcomes } from "./HnRouterSections";
import { AppsTabs } from "./HnApps";
import { HcAI } from "./HcAI";
import { HcConnected } from "./HcConnected";
import { Path } from "./HnPath";

/* The healthcare router: one promise, two doors, the patient journey, the five apps, platform or individual apps, AI, how it starts, common questions and the closing.
   All of it is audience neutral: nothing one audience would see and the other would not need. */

const SEGMENTS = ["Clinics", "Dental", "Aesthetics and wellness", "Multi-specialty clinics", "Hospitals", "Diagnostic centres", "Multi-location groups", "Other healthcare"];

export function HnRouter() {
  return (
    <HnShell active="overview" segments={SEGMENTS} hero={<Hero />}>
      <style>{pageCss + css}</style>
      <Journey />
      <Outcomes />
      <AppsTabs />
      <HcAI />
      <HcConnected />
      <Close rich title="Request a demo for your clinic or hospital." body="Tell us how you work today, and we will show where EVOQ fits." note="Pricing depends on what you need." where="closing, router" />
    </HnShell>
  );
}

function Hero() {
  return (
    <section id="overview" className="hn-hero">
      <div className="hn-wrap">
        <div className="hn-hg2">
          <div className="hn-hl">
            <p className="hn-eyebrow">EVOQ Healthcare</p>
            <h1 className="hn-h1">Enquiries followed up, appointments organized, patients kept in touch.</h1>
            <p className="hn-hp">EVOQ Healthcare helps clinics and hospitals follow enquiries to the first visit, organize appointments and providers, and stay in touch with patients afterwards.</p>
          </div>
          <div className="hn-hr">
            <p className="hn-which">Which one are you?</p>
            <Path
              id="clinics" href={`${BASE}/clinics`} chipHref={`${BASE}/clinics#specialities`} photo="/healthcare/stock/care-clinics-2.jpg" pos="50% 38%" ac="#2064B6"
              label="For clinics" title="Set up the front desk, the schedule and the follow ups."
              chips={["General clinics", "Dental", "Aesthetics", "Wellness", "Multi-specialty clinics"]} cta="See EVOQ for clinics"
              activity={[
                { t: "New enquiry", d: "Priya Menon, Website", face: "priya" },
                { t: "Booked", d: "10:30 with Dr. Shah", face: "doctor" },
                { t: "Reminder sent", d: "SMS to Priya Menon", ic: "bell" },
              ]}
            />
            <Path
              id="hospitals" href={`${BASE}/hospitals`} chipHref={`${BASE}/hospitals#settings`} photo="/healthcare/stock/care-hospitals-2.jpg" pos="50% 40%" ac="#31465A"
              label="For hospitals" title="Add referral and scheduling tools beside your hospital system."
              chips={["Hospitals", "Diagnostic centres", "Multi-location groups"]} cta="See EVOQ for hospitals"
              activity={[
                { t: "Referral received", d: "From Cardiology", ic: "message" },
                { t: "Scheduled", d: "Dr. Iyer, Tuesday 11:00", ic: "calendar" },
                { t: "Tracked", d: "To the first visit", ic: "tick" },
              ]}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

const css = `
  .hn-hero{padding:48px 0 72px}
  .hn-hg2{display:grid;grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr);gap:56px;align-items:center}
  .hn-h1{margin:0;font-family:var(--font-display),system-ui,sans-serif;font-size:38px;font-weight:800;line-height:1.14;letter-spacing:-.02em;color:${C.NAVY};text-wrap:balance}
  .hn-hp{margin:20px 0 0;max-width:520px;font-size:17px;line-height:1.65;color:${C.SOFT}}
  .hn-hr{display:grid;gap:18px}
  .hn-which{margin:0;font-size:14px;font-weight:700;letter-spacing:.04em;color:${C.NAVY}}
  @media (max-width:1000px){.hn-hg2{grid-template-columns:1fr;gap:36px}.hn-h1{font-size:32px}}
  @media (max-width:760px){.hn-hero{padding:36px 0 48px}.hn-h1{font-size:27px}.hn-hp{font-size:16px}}
`;
