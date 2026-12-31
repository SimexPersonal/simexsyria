import { CompanyPage } from "@/components/pages/companies";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("ar", "motors");

export default function Page() {
  return <CompanyPage lang="ar" company="motors" />;
}
