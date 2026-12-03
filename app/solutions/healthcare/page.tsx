import { HnRouter } from "@/components/healthcare/HnRouter";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/solutions/healthcare");

export default function HealthcareRouter() {
  return <HnRouter />;
}
