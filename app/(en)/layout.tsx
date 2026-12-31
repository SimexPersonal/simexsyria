import "../globals.css";
import { SiteDocument } from "@/components/site/document";

export default function EnglishLayout({ children }: { children: React.ReactNode }) {
  return <SiteDocument lang="en">{children}</SiteDocument>;
}
