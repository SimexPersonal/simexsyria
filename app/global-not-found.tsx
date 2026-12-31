import type { Metadata } from "next";
import { getContent } from "@/content";
import { fontVariables } from "@/lib/fonts";
import { href, type Lang } from "@/lib/routes";
import "./globals.css";

export const metadata: Metadata = { title: "404 | SIMEX Trading Group Syria", robots: { index: false } };

/** Unmatched addresses carry no language, so the message appears in both. */
export default function GlobalNotFound() {
  return (
    <html lang="en" className={fontVariables}>
      <body className="font-sans">
        <main className="wrap grid min-h-dvh content-center gap-16 py-16 lg:grid-cols-2">
          {(["en", "ar"] as Lang[]).map((lang) => {
            const t = getContent(lang).notFound;
            return (
              <div key={lang} lang={lang} dir={lang === "ar" ? "rtl" : "ltr"}>
                <h1 className="display-2">{t.h1}</h1>
                <p className="lead mt-5 text-slate">{t.text}</p>
                <a href={href(lang, "home")} className="btn btn-navy mt-8">{t.button}</a>
              </div>
            );
          })}
        </main>
      </body>
    </html>
  );
}
