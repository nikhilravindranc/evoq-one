import { HnRouter } from "@/components/healthcare/HnRouter";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/solutions/healthcare-new");

export default function HealthcareRouter() {
  return <HnRouter />;
}
