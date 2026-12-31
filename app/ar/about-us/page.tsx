import { AboutPage } from "@/components/pages/about";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("ar", "about");

export default function Page() {
  return <AboutPage lang="ar" />;
}
