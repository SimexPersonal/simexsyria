import { ArticlePage } from "@/components/pages/insights";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("en", "distribution");

export default function Page() {
  return <ArticlePage lang="en" article="distribution" />;
}
