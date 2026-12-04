import { HnHospitalsV1 } from "@/components/healthcare/HnHospitalsV1";
import { pageMeta } from "@/lib/seo";

/* Version 1 of the Hospitals page, kept for review beside /solutions/healthcare/hospitals. Not indexed and not in the sitemap. */
export const metadata = pageMeta("/solutions/healthcare/hospitals-v1");

export default function HealthcareHospitalsV1() {
  return <HnHospitalsV1 />;
}
