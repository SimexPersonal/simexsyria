import type { Metadata } from "next";
import { getContent } from "@/content";
import { articleKeys, href, type Lang, type PageKey } from "./routes";

/**
 * Set NEXT_PUBLIC_SITE_URL to the final domain. Until then the site tells
 * search engines not to index it, so a preview can't be listed by accident.
 */
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");
export const baseUrl = siteUrl ?? "http://localhost:3000";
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
    robots: siteUrl ? undefined : { index: false, follow: false },
  };
}
