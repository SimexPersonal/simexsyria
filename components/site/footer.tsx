import { cacheLife } from "next/cache";
import Image from "next/image";
import Link from "next/link";
import { getContent } from "@/content";
import { companyKeys, groupLegalName, href, qatarSite, type Lang } from "@/lib/routes";

async function year() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

export async function Footer({ lang }: { lang: Lang }) {
  const t = getContent(lang);
  const link = "inline-block py-1.5 hover:underline hover:decoration-gold hover:decoration-2 hover:underline-offset-6";
  return (
    <footer className="bg-navy-deep text-white">
      <div className="wrap grid gap-12 py-16 md:grid-cols-12 md:py-20">
        <div className="md:col-span-5">
          <Image src="/brand/simex-white.png" width={390} height={133} alt={t.ui.brand} className="h-16 w-auto" />
          <p className="mt-6 max-w-sm text-white/80">{t.footer.about}</p>
          <p lang="ar" dir="rtl" className="mt-6 w-fit text-white/80">{groupLegalName}</p>
        </div>
        <nav aria-label={t.footer.group} className="md:col-span-3">
          <h2 className="mb-3 text-xl">{t.footer.group}</h2>
          <ul>
            {(["about", "companies", "sectors", "partnerships", "insights", "contact", "privacy"] as const).map((key) => (
              <li key={key}><Link href={href(lang, key)} className={link}>{t.nav[key]}</Link></li>
            ))}
          </ul>
        </nav>
        <nav aria-label={t.footer.companies} className="md:col-span-4">
          <h2 className="mb-3 text-xl">{t.footer.companies}</h2>
          <ul>
            {companyKeys.map((key) => (
              <li key={key}><Link href={href(lang, key)} className={link}>{t.names[key]}</Link></li>
            ))}
            <li><a href={qatarSite} className={link}>{t.about.qatarLink}</a></li>
          </ul>
        </nav>
      </div>
      <div className="border-t border-white/20">
        <div className="wrap flex flex-col gap-3 py-6 text-sm text-white/75 lg:flex-row lg:justify-between lg:gap-12">
          <p className="shrink-0">© {await year()} {t.ui.brand}. {t.footer.rights}</p>
          <p>
            {t.footer.credit}{" "}
            <a className="underline" href="https://creativecommons.org/licenses/by/4.0/"><bdi>{t.footer.creditLicence}</bdi></a>
            {" ("}<a className="underline" href="https://commons.wikimedia.org/wiki/File:Syria,_Panorama_of_Damascus_at_sunset.jpg"><bdi>Wikimedia Commons</bdi></a>{"). "}
            {t.footer.illustrative}
          </p>
        </div>
      </div>
    </footer>
  );
}
