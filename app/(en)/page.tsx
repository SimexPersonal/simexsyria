import { HomePage } from "@/components/pages/home";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("en", "home");

export default function Page() {
  return <HomePage lang="en" />;
}
