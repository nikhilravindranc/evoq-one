import { HnScreensReview } from "@/components/healthcare/HnScreensReview";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/solutions/healthcare-new/screens");

export default function Screens() {
  return <HnScreensReview />;
}
