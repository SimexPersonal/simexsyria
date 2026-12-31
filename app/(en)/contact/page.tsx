import { ContactPage } from "@/components/pages/contact";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("en", "contact");

export default function Page() {
  return <ContactPage lang="en" />;
}
