import { CompaniesPage } from "@/components/pages/companies";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("en", "companies");

export default function Page() {
  return <CompaniesPage lang="en" />;
}
