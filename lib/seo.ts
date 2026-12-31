import type { Metadata } from "next";
import { getContent } from "@/content";
import { articleKeys, href, type Lang, type PageKey } from "./routes";

export const baseUrl = "https://simex.com.sy";

/** Search engines are told to stay away until the site is built with `npm run package:live`. */
export const live = process.env.SITE_LIVE === "1";
export const absolute = (path: string) => baseUrl + (path === "/" ? "" : path);

export function pageMeta(lang: Lang, page: PageKey): Metadata {
  const [title, description] = getContent(lang).meta[page];
  const url = absolute(href(lang, page));
  return {
    metadataBase: new URL(baseUrl),
    title,
    description,
    alternates: {
      canonical: url,
      languages: {
        en: absolute(href("en", page)),
        ar: absolute(href("ar", page)),
        "x-default": absolute(href("en", page)),
      },
    },
    openGraph: {
      type: (articleKeys as string[]).includes(page) ? "article" : "website",
      url,
      title,
      description,
      siteName: getContent(lang).ui.brand,
      locale: lang === "ar" ? "ar_SY" : "en_US",
      alternateLocale: lang === "ar" ? "en_US" : "ar_SY",
      images: [{ url: absolute("/og.jpg"), width: 1200, height: 630, alt: getContent(lang).ui.brand }],
    },
    twitter: { card: "summary_large_image" },
    robots: live ? undefined : { index: false, follow: false },
  };
}
