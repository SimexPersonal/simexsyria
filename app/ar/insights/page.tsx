import { InsightsPage } from "@/components/pages/insights";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("ar", "insights");

export default function Page() {
  return <InsightsPage lang="ar" />;
}
