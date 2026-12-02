import type { CSSProperties } from "react";
import { HnShell } from "@/components/healthcare/HnShell";
import { Close } from "@/components/healthcare/HnUi";
import { pageCss } from "@/components/healthcare/hnData";
import { AllScreenStyles } from "@/components/healthcare/HnScreensMore";
import { ClinicsProvider } from "@/components/healthcare/HnClinicsCtx";
import { ClinicsDemo, ClinicsGaps, ClinicsHero, ClinicsHospitalsLink, ClinicsInYourClinic, ClinicsPlatform, ClinicsTeam } from "@/components/healthcare/HnClinicsPage";
import { clinicsCss, css } from "@/components/healthcare/hnClinicsCss";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/solutions/healthcare-new/clinics");

const SEGMENTS = ["General clinic", "Dental", "Aesthetics and wellness", "Dermatology", "Physiotherapy", "Multi specialty clinic", "Other healthcare"];

/* The hero's full width photograph under a light overlay, from the very top of the page. */
const HERO_BG: CSSProperties = {
  background: "linear-gradient(90deg,rgba(244,251,250,.97) 0%,rgba(244,251,250,.93) 40%,rgba(244,251,250,.6) 72%,rgba(238,246,255,.4) 100%), url(/healthcare/hn/clinic-hero.webp) center / cover no-repeat",
};

export default function HealthcareClinics() {
  return (
    <ClinicsProvider>
      <HnShell active="clinics" segments={SEGMENTS} segmentLabel="Type of clinic" hero={<ClinicsHero />} heroBg={HERO_BG}>
        <style>{pageCss + clinicsCss + css}</style>
        <AllScreenStyles />
        <ClinicsInYourClinic />
        <ClinicsTeam />
        <ClinicsPlatform />
        <ClinicsGaps />
        <ClinicsDemo />
        <Close rich title="Show us how your clinic runs today." body="Tell us your clinic type, its size and who uses the platform, and we will walk through EVOQ Healthcare with that in mind." note="Pricing depends on what you need." where="closing, clinics page" extra={<ClinicsHospitalsLink />} />
      </HnShell>
    </ClinicsProvider>
  );
}
