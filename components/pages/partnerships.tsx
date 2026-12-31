import Image from "next/image";
import Link from "next/link";
import { Arrow, Cta, Page, PageIntro } from "@/components/site/parts";
import { getContent } from "@/content";
import { contactHref, href, type Lang } from "@/lib/routes";
import { Brands } from "./home";

export function PartnershipsPage({ lang }: { lang: Lang }) {
  const t = getContent(lang);
  const p = t.partnershipsPage;
  return (
    <Page lang={lang} page="partnerships" label={t.nav.partnerships}>
      <PageIntro title={p.h1} lead={p.lead}>
        <Link href={contactHref(lang, "group") + "&type=partnership"} className="btn btn-navy mt-8">{p.button}<Arrow /></Link>
      </PageIntro>
      <Brands lang={lang} title={p.currentTitle} />
      <section className="wrap section grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2 data-lines className="display-2">{p.typesTitle}</h2>
          <Image src="/images/warehouse.webp" alt={p.imageAlt} width={500} height={500} sizes="(min-width: 1024px) 30vw, 420px" className="mt-10 w-full max-w-[420px]" />
        </div>
        <dl data-stagger className="lg:col-span-7 lg:col-start-6">
          {p.types.map((type) => (
            <div key={type.title} className="border-b border-border py-7 first:pt-0">
              <dt className="display-3 font-heading">{type.title}</dt>
              <dd className="mt-2 text-lg text-slate">{type.text}</dd>
            </div>
          ))}
        </dl>
      </section>
      <section className="bg-mist">
        <div className="wrap section">
          <h2 data-lines className="display-2">{p.stepsTitle}</h2>
          <ol data-stagger className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {p.steps.map((step, index) => (
              <li key={step.title} className="border-t-2 border-navy pt-5">
                <span aria-hidden className="font-heading text-5xl text-gold [-webkit-text-stroke:0.5px_var(--color-navy)]">{index + 1}</span>
                <h3 className="display-3 mt-3">{step.title}</h3>
                <p className="mt-2 text-slate">{step.text}</p>
              </li>
            ))}
          </ol>
          <Link href={href(lang, "distribution")} className="text-link mt-14">{p.guide}<Arrow /></Link>
        </div>
      </section>
      <Cta lang={lang} label={p.button} />
    </Page>
  );
}
