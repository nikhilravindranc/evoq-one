import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { HnShell } from "@/components/healthcare/HnShell";
import { HERO_BG } from "@/components/healthcare/HnHero";
import { AllScreenStyles } from "@/components/healthcare/HnScreensMore";
import { ClinicsBody, ClinicsHero } from "@/components/healthcare/HnClinicsView";
import { VIEWS, legacyView, resolveView } from "@/components/healthcare/hnClinicsViews";
import { viewHref } from "@/components/healthcare/hnClinicsLinks";
import { pageMeta } from "@/lib/seo";

/* One Clinics page. The view is kept in the address as ?for=<id> (docs/healthcare-clinics-microsite-plan.md). The page reads it on the server, so a
   shared link opens on the right view with the right title, and the browser then changes views in place. */

const PATH = "/solutions/healthcare-new/clinics";
type SP = Promise<Record<string, string | string[] | undefined>>;
const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);

export async function generateMetadata({ searchParams }: { searchParams: SP }): Promise<Metadata> {
  const base = pageMeta(PATH);
  const v = VIEWS[resolveView(one((await searchParams).for))];
  if (!v) return base;
  return {
    ...base,
    title: { absolute: v.metaTitle },
    description: v.metaDescription,
    openGraph: { ...base.openGraph, title: v.metaTitle, description: v.metaDescription },
    twitter: { ...base.twitter, title: v.metaTitle, description: v.metaDescription },
  };
}

const SEGMENTS = ["General clinic", "Dental", "Aesthetics and wellness", "Dermatology", "Physiotherapy", "Multi specialty clinic", "Eye care", "ENT", "Pediatrics", "Women's health and fertility", "Orthopedics and chiropractic", "Mental health and therapy", "Ayurveda and traditional medicine", "Other healthcare"];

export default async function HealthcareClinics({ searchParams }: { searchParams: SP }) {
  const q = await searchParams;
  if (!one(q.for)) {
    const old = legacyView({ type: one(q.type), size: one(q.size), role: one(q.role) });
    if (old) redirect(viewHref(old));
  }
  return (
    <HnShell segments={SEGMENTS} segmentLabel="Type of clinic" hero={<ClinicsHero />} heroBg={HERO_BG}>
      <AllScreenStyles />
      <ClinicsBody />
    </HnShell>
  );
}
