import { ArticlePage } from "@/components/pages/insights";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("en", "itQuotation");

export default function Page() {
  return <ArticlePage lang="en" article="itQuotation" />;
}
