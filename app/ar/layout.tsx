import "../globals.css";
import { SiteDocument } from "@/components/site/document";

export default function ArabicLayout({ children }: { children: React.ReactNode }) {
  return <SiteDocument lang="ar">{children}</SiteDocument>;
}
