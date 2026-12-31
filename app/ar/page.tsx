import { HomePage } from "@/components/pages/home";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("ar", "home");

export default function Page() {
  return <HomePage lang="ar" />;
}
