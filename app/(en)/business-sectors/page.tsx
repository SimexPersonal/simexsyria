import { SectorsPage } from "@/components/pages/sectors";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("en", "sectors");

export default function Page() {
  return <SectorsPage lang="en" />;
}
