import { HnShell } from "@/components/healthcare/HnShell";
import { HnSolutionsClose } from "@/components/healthcare/HnSolutionsClose";
import { pageCss } from "@/components/healthcare/hnData";
import { HERO_BG } from "@/components/healthcare/HnHero";
import { HnSolutionsHero, HnSolutionsPage } from "@/components/healthcare/HnSolutionsPage";
import { AllScreenStyles } from "@/components/healthcare/HnScreensMore";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/solutions/healthcare-new/solutions");

const SEGMENTS = ["Clinics", "Dental", "Aesthetics and wellness", "Multi-specialty clinics", "Hospitals", "Diagnostic centres", "Multi-location groups", "Other healthcare"];

export default function HealthcareSolutions() {
  return (
    <HnShell active="solutions" segments={SEGMENTS} hero={<HnSolutionsHero />} heroBg={HERO_BG}>
      <style>{pageCss}</style>
      <AllScreenStyles />
      <HnSolutionsPage />
      <HnSolutionsClose />
    </HnShell>
  );
}
