import { HnShell } from "./HnShell";
import { ProductAgentBlock } from "@/components/evi/ProductAgentBlock";
import { Close } from "./HnUi";
import { pageCss } from "./hnData";
import { Outcomes } from "./HnRouterSections";
import { HnJourney } from "./HnJourney";
import { HnHero, HERO_BG } from "./HnHero";
import { HnSolutionsCommon } from "./HnSolutionsCommon";
import { HnWhoFor } from "./HnWhoFor";
import { AllScreenStyles } from "./HnScreensMore";
import { HnConnected } from "./HnConnected";
import { HnTrust } from "./HnTrust";

/* The main healthcare page (docs/healthcare-landing-plan.md, section 4): hero, the patient journey, outcomes, the five solutions in plain words (the same for clinics and hospitals,
   with their screens on the Clinics page), two cards to the clinics and hospitals pages, Connected and protected (systems and security), the integrations, the EVI and background agents block, and the closing. */

const SEGMENTS = ["Clinics", "Dental", "Aesthetics and wellness", "Multi-specialty clinics", "Hospitals", "Diagnostic centres", "Multi-location groups", "Other healthcare"];

export function HnRouter() {
  return (
    <HnShell segments={SEGMENTS} hero={<HnHero />} heroBg={HERO_BG}>
      <style>{pageCss}</style>
      <AllScreenStyles />
      <HnJourney />
      <Outcomes />
      <HnSolutionsCommon />
      <HnWhoFor />
      <HnTrust />
      <HnConnected />
      <ProductAgentBlock industry="healthcare" title="Cancelled slots filled, with your team in charge." lead="Waitlist Backfill finds patients who can take a cancelled slot and drafts the invitations. Your team reviews before anything is sent." />
      <Close rich title="Request a demo for your clinic or hospital." body="Tell us how your practice runs today, and we will walk through it in EVOQ Healthcare." where="closing, main page" />
    </HnShell>
  );
}
