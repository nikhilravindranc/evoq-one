import { HnShell } from "./HnShell";
import { ProductAgentBlock } from "@/components/evi/ProductAgentBlock";
import { Close } from "./HnUi";
import { pageCss } from "./hnData";
import { Outcomes } from "./HnRouterSections";
import { HnJourney } from "./HnJourney";
import { HnHero, HERO_BG } from "./HnHero";
import { HnSolutionsTabs } from "./HnSolutionsTabs";
import { HnFeatures } from "./HnFeatures";
import { AllScreenStyles } from "./HnScreensMore";
import { HnConnected } from "./HnConnected";
import { HnSecurity } from "./HnSecurity";

/* The main healthcare page (docs/healthcare-landing-plan.md, section 4): hero, the patient journey, outcomes, the five solutions (Tebra style tabs
   with one common button to the Solutions page), the feature section (AI last), how it works with other systems, and the closing. */

const SEGMENTS = ["Clinics", "Dental", "Aesthetics and wellness", "Multi-specialty clinics", "Hospitals", "Diagnostic centres", "Multi-location groups", "Other healthcare"];

export function HnRouter() {
  return (
    <HnShell segments={SEGMENTS} hero={<HnHero />} heroBg={HERO_BG}>
      <style>{pageCss}</style>
      <AllScreenStyles />
      <HnJourney />
      <Outcomes />
      <HnSolutionsTabs />
      <HnFeatures />
      <HnConnected />
      <ProductAgentBlock industry="healthcare" title="Cancelled slots filled, with your team in charge." lead="Waitlist Backfill finds patients who can take a cancelled slot and drafts the invitations. Your team reviews before anything is sent." />
      <HnSecurity />
      <Close rich title="Request a demo for your clinic or hospital." body="Tell us how your practice runs today, and we will walk through it in EVOQ Healthcare." where="closing, main page" />
    </HnShell>
  );
}
