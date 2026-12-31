import { SectorsPage } from "@/components/pages/sectors";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("ar", "sectors");

export default function Page() {
  return <SectorsPage lang="ar" />;
}
