import { CompanyPage } from "@/components/pages/companies";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("en", "motors");

export default function Page() {
  return <CompanyPage lang="en" company="motors" />;
}
