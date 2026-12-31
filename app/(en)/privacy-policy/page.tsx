import { PrivacyPage } from "@/components/pages/contact";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("en", "privacy");

export default function Page() {
  return <PrivacyPage lang="en" />;
}
