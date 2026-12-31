import Link from "next/link";
import { Arrow, Cta, JsonLd, Page, PageIntro } from "@/components/site/parts";
import { getContent } from "@/content";
import type { Section } from "@/content/en";
import { articleKeys, href, type ArticleKey, type CompanyKey, type Lang } from "@/lib/routes";
import { absolute } from "@/lib/seo";

export function InsightsPage({ lang }: { lang: Lang }) {
  const t = getContent(lang);
  const i = t.insightsPage;
  return (
    <Page lang={lang} page="insights" label={t.nav.insights}>
      <PageIntro title={i.h1} lead={i.lead} />
      <section className="wrap pb-28">
        <h2 className="mb-2 text-2xl">{i.guidesTitle}</h2>
        {articleKeys.map((key) => (
          <article key={key} className="relative grid gap-4 border-t-2 border-navy py-9 lg:grid-cols-12 lg:py-12">
            <h3 className="display-2 lg:col-span-7"><Link href={href(lang, key)} className="after:absolute after:inset-0 hover:underline hover:decoration-gold hover:decoration-3 hover:underline-offset-8">{t.articles[key].title}</Link></h3>
            <div className="lg:col-span-4 lg:col-start-9">
              <p className="text-lg text-slate">{t.articles[key].summary}</p>
              <p aria-hidden className="mt-4 flex items-center gap-2 font-semibold">{i.read}<Arrow /></p>
            </div>
          </article>
        ))}
      </section>
      <section className="bg-mist">
        <div className="wrap section grid gap-10 lg:grid-cols-12">
          <h2 data-lines className="display-2 lg:col-span-4">{i.newsTitle}</h2>
          <ol className="lg:col-span-7 lg:col-start-6">
            {t.about.timeline.slice(1).reverse().map((item) => (
              <li key={item.date} className="grid gap-1 border-b border-navy/15 py-6 sm:grid-cols-[11rem_1fr] sm:gap-6">
                <p className="font-semibold text-slate">{item.date}</p>
                <div><h3 className="display-3">{item.title}</h3><p className="mt-1 text-slate">{item.text}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <Cta lang={lang} />
    </Page>
  );
}

export function Sections({ sections }: { sections: Section[] }) {
  return sections.map((section) => (
    <section key={section.title}>
      <h2 className="display-3 mb-3 mt-12">{section.title}</h2>
      <div className="space-y-4">{section.body.map((text) => <p key={text}>{text}</p>)}</div>
      {section.list && <ul className="mt-4 list-disc space-y-2 ps-6 marker:text-gold">{section.list.map((item) => <li key={item}>{item}</li>)}</ul>}
    </section>
  ));
}

export function ArticlePage({ lang, article }: { lang: Lang; article: ArticleKey }) {
  const t = getContent(lang);
  const a = t.articles[article];
  const company = a.company as CompanyKey;
  return (
    <Page lang={lang} page={article} parents={["insights"]} label={a.title}>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Article", headline: a.title, description: a.summary, inLanguage: lang, datePublished: "2026-12-30", dateModified: "2026-12-30", mainEntityOfPage: absolute(href(lang, article)), image: absolute("/og.jpg"), author: { "@type": "Organization", name: t.ui.brand, url: absolute(href(lang, "home")) }, publisher: { "@id": absolute("/") + "#organization" } }} />
      <div className="wrap grid gap-12 pb-28 pt-10 lg:grid-cols-12 lg:pt-16">
        <article className="lg:col-span-8">
          <h1 className="display-1">{a.title}</h1>
          <p className="mt-6 text-slate">{t.ui.brand} · {a.updated}</p>
          <div className="mt-10 max-w-[42rem] text-lg leading-relaxed rtl:leading-loose">
            <p className="lead font-semibold">{a.intro}</p>
            <Sections sections={a.sections} />
            <p className="mt-12 border-t-2 border-gold pt-6 font-semibold">{a.closing}</p>
            {a.sources.length > 0 && (
              <section className="mt-12 text-base">
                <h2 className="mb-3 text-xl">{t.ui.sources}</h2>
                <ul className="space-y-2">{a.sources.map((source) => <li key={source.url}><a className="underline" href={source.url} target="_blank" rel="noopener">{source.label}<span className="sr-only"> ({t.ui.newTab})</span></a></li>)}</ul>
              </section>
            )}
          </div>
        </article>
        <aside className="lg:col-span-3 lg:col-start-10">
          <div className="bg-mist p-7 lg:sticky lg:top-28">
            <p className="font-semibold text-slate">{t.ui.related}</p>
            <p className="display-3 mt-2 font-heading">{t.names[company]}</p>
            <p className="mt-3">{t.companies[company].short}</p>
            <Link href={href(lang, company)} className="text-link mt-5">{t.companyPage.open}<Arrow /></Link>
          </div>
          <Link href={href(lang, "insights")} className="text-link mt-8">{t.ui.allGuides}</Link>
        </aside>
      </div>
      <Cta lang={lang} company={company} label={t.companies[company].cta} />
    </Page>
  );
}
