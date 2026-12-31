import { ArticlePage } from "@/components/pages/insights";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("en", "oilLabel");

export default function Page() {
  return <ArticlePage lang="en" article="oilLabel" />;
}
