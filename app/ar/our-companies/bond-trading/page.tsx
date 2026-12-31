import { CompanyPage } from "@/components/pages/companies";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("ar", "trading");

export default function Page() {
  return <CompanyPage lang="ar" company="trading" />;
}
