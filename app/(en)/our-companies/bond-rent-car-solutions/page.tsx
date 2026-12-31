import { CompanyPage } from "@/components/pages/companies";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("en", "rent");

export default function Page() {
  return <CompanyPage lang="en" company="rent" />;
}
