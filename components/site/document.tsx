import type { ReactNode } from "react";
import { getContent } from "@/content";
import { fontVariables } from "@/lib/fonts";
import { companyKeys, contactHref, href, type Lang } from "@/lib/routes";
import { Footer } from "./footer";
import { Header } from "./header";

/** The html shell shared by the English and Arabic root layouts. */
export function SiteDocument({ lang, children }: { lang: Lang; children: ReactNode }) {
  const t = getContent(lang);
  return (
    <html lang={lang} dir={lang === "ar" ? "rtl" : "ltr"} className={`${fontVariables} antialiased`}>
      <body className="flex min-h-dvh flex-col font-sans">
        <a href="#main" className="btn btn-gold sr-only z-100 focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:px-6">
          {t.ui.skip}
        </a>
        <Header
          ui={t.ui}
          home={href(lang, "home")}
          links={(["about", "companies", "sectors", "partnerships", "insights", "contact"] as const).map((key) => ({ label: t.nav[key], href: href(lang, key) }))}
          companies={companyKeys.map((key) => ({ label: t.names[key], note: t.companies[key].field, href: href(lang, key) }))}
          companiesHref={href(lang, "companies")}
          partnerHref={contactHref(lang, "group") + "&type=partnership"}
        />
        <main id="main" tabIndex={-1} className="flex-1 outline-none">
          {children}
        </main>
        <Footer lang={lang} />
      </body>
    </html>
  );
}
