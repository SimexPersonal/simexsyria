import { ArticlePage } from "@/components/pages/insights";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("ar", "oilLabel");

export default function Page() {
  return <ArticlePage lang="ar" article="oilLabel" />;
}
