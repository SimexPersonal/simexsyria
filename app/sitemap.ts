import type { MetadataRoute } from "next";
import { href, paths, type Lang, type PageKey } from "@/lib/routes";
import { absolute } from "@/lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return (Object.keys(paths) as PageKey[]).flatMap((page) =>
    (["en", "ar"] as Lang[]).map((lang) => ({
      url: absolute(href(lang, page)),
      alternates: { languages: { en: absolute(href("en", page)), ar: absolute(href("ar", page)) } },
    })),
  );
}
