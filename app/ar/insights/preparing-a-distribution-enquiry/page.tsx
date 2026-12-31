import { ArticlePage } from "@/components/pages/insights";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("ar", "distribution");

export default function Page() {
  return <ArticlePage lang="ar" article="distribution" />;
}
