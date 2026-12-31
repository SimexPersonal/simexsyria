import Image from "next/image";
import Link from "next/link";
import { CompanyShowcase } from "@/components/site/company-showcase";
import { Fold } from "@/components/site/fold";
import { Motion } from "@/components/site/motion";
import { Arrow, CompanyPicture, Cta, OrganizationJsonLd } from "@/components/site/parts";
import { getContent } from "@/content";
import { companyKeys, contactHref, href, type CompanyKey, type Lang } from "@/lib/routes";

export function HomePage({ lang }: { lang: Lang }) {
  const t = getContent(lang);
  const h = t.home;
  return (
    <Motion>
      <OrganizationJsonLd lang={lang} />

      <section className="overflow-hidden">
        <div className="wrap grid items-center gap-12 pb-16 pt-12 lg:min-h-[calc(100svh-5rem)] lg:grid-cols-12 lg:gap-8 lg:py-10">
          <div className="lg:col-span-6">
            <h1>
              <span className="mb-5 block font-sans text-lg font-semibold text-slate">{h.h1Context}</span>
              {h.h1.map((line) => <span key={line} className="display-1 block">{line}{" "}</span>)}
            </h1>
            <p className="lead mt-7 max-w-xl text-slate">{h.lead}</p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link href={href(lang, "companies")} className="btn btn-navy">{h.cta1}<Arrow /></Link>
              <Link href={contactHref(lang, "group") + "&type=partnership"} className="btn btn-line">{h.cta2}</Link>
            </div>
          </div>
          <div className="mx-auto w-full max-w-[34rem] lg:col-span-6 lg:max-w-[min(100%,calc((100svh-9rem)*0.947))]">
            <Fold src="/images/damascus.webp" alt={h.heroAlt} sizes="(min-width: 1024px) 80vw, 100vw" />
          </div>
        </div>
      </section>

      <section className="bg-navy text-white">
        <div className="wrap section">
          <div className="grid gap-10 lg:grid-cols-12">
            <h2 data-lines className="display-2 lg:col-span-5">{h.heritageTitle}</h2>
            <div className="lead space-y-5 text-white/85 lg:col-span-6 lg:col-start-7">
              {h.heritage.map((text) => <p key={text}>{text}</p>)}
              <p><Link href={href(lang, "about")} className="text-link text-white">{h.heritageLink}<Arrow /></Link></p>
            </div>
          </div>
          <dl className="mt-16 grid gap-10 sm:grid-cols-2 sm:gap-1 lg:mt-24">
            {h.heritagePoints.map((point, index) => (
              <div key={point.year} className={`border-t-4 pt-6 ${index ? "border-gold sm:ps-8" : "border-white/45 sm:pe-8"}`}>
                <dt className="flex items-baseline gap-4 font-heading">
                  <span className={`text-[clamp(4rem,10vw,9rem)] leading-none ${index ? "text-gold" : ""}`}>{point.year}</span>
                  <span className="text-2xl">{point.place}</span>
                </dt>
                <dd className="mt-4 text-lg text-white/85">{point.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="wrap pt-24 lg:pt-36">
        <div className="mb-14 grid gap-6 lg:mb-6 lg:grid-cols-12 lg:items-end">
          <h2 data-lines className="display-2 lg:col-span-6">{h.companiesTitle}</h2>
          <p className="lead text-slate lg:col-span-5 lg:col-start-8">{h.companiesLead}</p>
        </div>
        <CompanyShowcase
          items={companyKeys.map((key) => ({
            name: t.names[key],
            field: t.companies[key].field,
            text: t.companies[key].short,
            href: href(lang, key),
            picture: <CompanyPicture lang={lang} company={key} sizes="(min-width: 1024px) 45vw, 92vw" />,
          }))}
        />
      </section>

      <section className="wrap section">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 data-lines className="display-2">{h.finderTitle}</h2>
            <p className="lead mt-5 text-slate">{h.finderLead}</p>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <div aria-hidden className="hidden justify-between border-b-2 border-navy pb-3 font-semibold sm:flex">
              <span>{h.finderNeed}</span><span>{h.finderCompany}</span>
            </div>
            <ul data-stagger>
              {h.finder.map((row) => (
                <li key={row.need} className="border-b border-border">
                  <Link href={href(lang, row.company as CompanyKey)} className="group grid gap-1 py-5 sm:grid-cols-[1fr_auto] sm:items-center sm:gap-8">
                    <span className="text-lg group-hover:underline group-hover:decoration-gold group-hover:decoration-2 group-hover:underline-offset-6">{row.need}</span>
                    <span className="text-slate sm:text-end">{t.names[row.company as CompanyKey]}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <Brands lang={lang} title={h.brandsTitle} />

      <section className="wrap section">
        <h2 data-lines className="display-2 max-w-3xl">{h.principlesTitle}</h2>
        <dl data-stagger className="mt-14 grid gap-x-16 gap-y-10 md:grid-cols-2 lg:ms-[33.333%]">
          {h.principles.map((item) => (
            <div key={item.title}>
              <dt className="display-3 font-heading">{item.title}</dt>
              <dd className="mt-2 text-lg text-slate">{item.text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <Cta lang={lang} />
    </Motion>
  );
}

/** HP and MEGUIN side by side, meeting at a seam like the two halves of the logo. */
export function Brands({ lang, title }: { lang: Lang; title: string }) {
  const { hp, meguin } = getContent(lang).home;
  return (
    <section>
      <div className="wrap pb-12"><h2 data-lines className="display-2 max-w-3xl">{title}</h2></div>
      <div className="grid gap-1 lg:grid-cols-2">
        <article className="flex flex-col bg-[#d2e3f2]">
          <div className="relative aspect-[16/11]"><Image src="/images/hp-devices.webp" alt={hp.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-contain p-[7%]" /></div>
          <div className="flex flex-1 flex-col items-start p-7 md:p-12 lg:ps-[max(3.5rem,calc((100vw-85rem)/2+3.5rem))]">
            <h3 className="display-2">{hp.title}</h3>
            <p className="lead mb-8 mt-4 max-w-lg">{hp.text}</p>
            <Link href={href(lang, "bis")} className="text-link mt-auto">{hp.link}<Arrow /></Link>
          </div>
        </article>
        <article className="flex flex-col bg-navy-deep text-white">
          <div data-reveal className="relative aspect-[16/11] overflow-hidden"><Image data-drift src="/images/workshop-oil.webp" alt={meguin.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" /></div>
          <div className="flex flex-1 flex-col items-start p-7 md:p-12 lg:pe-[max(3.5rem,calc((100vw-85rem)/2+3.5rem))]">
            <h3>
              {/* eslint-disable-next-line @next/next/no-img-element -- SVG logo, nothing to optimize */}
              <img src="/brand/meguin.svg" alt={meguin.title} width={652} height={280} className="h-[4.5rem] w-auto" loading="lazy" />
            </h3>
            <p className="lead mb-8 mt-4 max-w-lg text-white/85">{meguin.text}</p>
            <Link href={href(lang, "trading")} className="text-link mt-auto">{meguin.link}<Arrow /></Link>
          </div>
        </article>
      </div>
    </section>
  );
}
