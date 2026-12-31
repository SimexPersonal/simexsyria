import { PrivacyPage } from "@/components/pages/contact";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("ar", "privacy");

export default function Page() {
  return <PrivacyPage lang="ar" />;
}
