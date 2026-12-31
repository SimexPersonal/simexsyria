import { PartnershipsPage } from "@/components/pages/partnerships";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("en", "partnerships");

export default function Page() {
  return <PartnershipsPage lang="en" />;
}
