import { HnClinics } from "@/components/healthcare/HnClinics";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/solutions/healthcare-new/clinics");

export default function HealthcareClinics() {
  return <HnClinics />;
}
