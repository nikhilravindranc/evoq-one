import { HnHospitals } from "@/components/healthcare/HnHospitals";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/solutions/healthcare-new/hospitals");

export default function HealthcareHospitals() {
  return <HnHospitals />;
}
