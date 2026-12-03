import { HnHospitals } from "@/components/healthcare/HnHospitals";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/solutions/healthcare/hospitals");

export default function HealthcareHospitals() {
  return <HnHospitals />;
}
