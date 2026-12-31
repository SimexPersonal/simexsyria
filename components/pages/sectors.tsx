import Image from "next/image";
import Link from "next/link";
import { Arrow, Cta, Page, PageIntro } from "@/components/site/parts";
import { getContent } from "@/content";
import { href, type CompanyKey, type Lang } from "@/lib/routes";

export function SectorsPage({ lang }: { lang: Lang }) {
  const t = getContent(lang);
  const s = t.sectorsPage;
  return (
    <Page lang={lang} page="sectors" label={t.nav.sectors}>
      <PageIntro title={s.h1} lead={s.lead} />
      <div className="wrap pb-28 lg:pb-40">
        {s.items.map((item) => (
          <section key={item.title} className="grid gap-8 border-t-2 border-navy py-12 lg:grid-cols-12 lg:py-16">
            <h2 data-lines className="display-2 lg:col-span-5">{item.title}</h2>
            <div className={item.image ? "lg:col-span-3" : "lg:col-span-4"}>
              <p className="text-lg text-slate">{item.text}</p>
              <p className="mb-2 mt-7 font-semibold">{s.handledBy}</p>
              <ul className="space-y-3">
                {item.companies.map((key) => <li key={key}><Link href={href(lang, key as CompanyKey)} className="text-link">{t.names[key as CompanyKey]}<Arrow /></Link></li>)}
              </ul>
            </div>
            {item.image && (
              <div data-reveal className={`relative aspect-[4/3] overflow-hidden lg:col-span-4 ${item.image === "hp-devices" ? "bg-[#d2e3f2]" : ""}`}>
                <Image src={`/images/${item.image}.webp`} alt={item.alt} fill sizes="(min-width: 1024px) 32vw, 92vw" className={item.image === "hp-devices" ? "object-contain p-[7%]" : "object-cover"} />
              </div>
            )}
          </section>
        ))}
      </div>
      <Cta lang={lang} />
    </Page>
  );
}
