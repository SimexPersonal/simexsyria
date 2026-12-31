import { CompanyPage } from "@/components/pages/companies";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("ar", "rent");

export default function Page() {
  return <CompanyPage lang="ar" company="rent" />;
}
