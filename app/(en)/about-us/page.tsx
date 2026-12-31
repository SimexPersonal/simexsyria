import { AboutPage } from "@/components/pages/about";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("en", "about");

export default function Page() {
  return <AboutPage lang="en" />;
}
