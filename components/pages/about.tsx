import Image from "next/image";
import Link from "next/link";
import { Arrow, Cta, Page, PageIntro, QatarLink } from "@/components/site/parts";
import { getContent } from "@/content";
import { href, type Lang } from "@/lib/routes";

export function AboutPage({ lang }: { lang: Lang }) {
  const t = getContent(lang);
  const a = t.about;
  const position = (at: number) => `${((at - 1971) / (2026.3 - 1971)) * 100}%`;
  return (
    <Page lang={lang} page="about" label={t.nav.about}>
      <PageIntro title={a.h1} lead={a.lead} />
      <div data-reveal className="relative h-[clamp(16rem,48vw,38rem)] overflow-hidden">
        <Image data-drift src="/images/damascus.webp" alt={a.imageAlt} fill sizes="100vw" className="object-cover" />
      </div>

      <section className="wrap section grid gap-10 lg:grid-cols-12">
        <h2 data-lines className="display-2 lg:col-span-4">{a.storyTitle}</h2>
        <div className="lead space-y-6 lg:col-span-7 lg:col-start-6">
          {a.story.map((text) => <p key={text}>{text}</p>)}
          <p><QatarLink lang={lang} /></p>
        </div>
      </section>

      <section className="bg-mist">
        <div className="wrap section">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <h2 data-lines className="display-2 lg:col-span-6">{a.timelineTitle}</h2>
            <p className="lead text-slate lg:col-span-5 lg:col-start-8">{a.timelineLead}</p>
          </div>
          {/* Drawn to scale: 1971 at one end, the Syrian registrations at the other */}
          <div aria-hidden className="relative mb-12 mt-16 h-5">
            <div className="absolute inset-x-0 top-2 h-1 bg-gradient-to-r from-navy to-gold rtl:bg-gradient-to-l" />
            {a.timeline.map((item) => <span key={item.date} className="absolute top-0 h-5 w-1 bg-navy" style={{ insetInlineStart: `min(${position(item.at)}, calc(100% - 0.25rem))` }} />)}
          </div>
          <ol className="grid gap-10 md:grid-cols-[2fr_1fr_1fr_1fr] md:gap-8">
            {a.timeline.map((item) => (
              <li key={item.date}>
                <p className="display-3 font-heading">{item.date}</p>
                <h3 className="mt-3 font-sans text-lg font-semibold">{item.title}</h3>
                <p className="mt-2 max-w-sm text-slate">{item.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="wrap section grid gap-16 lg:grid-cols-2 lg:gap-24">
        {[[a.visionTitle, a.vision], [a.missionTitle, a.mission]].map(([title, text]) => (
          <div key={title}>
            <h2 className="mb-5 text-xl text-slate">{title}</h2>
            <p className="display-3 text-balance font-heading">{text}</p>
          </div>
        ))}
      </section>

      <section className="wrap grid gap-10 pb-28 pt-4 lg:grid-cols-12">
        <h2 data-lines className="display-2 lg:col-span-4">{a.valuesTitle}</h2>
        <dl data-stagger className="lg:col-span-7 lg:col-start-6">
          {a.values.map((value) => (
            <div key={value.title} className="grid gap-1 border-b border-border py-5 sm:grid-cols-[14rem_1fr] sm:gap-6">
              <dt className="text-lg font-semibold">{value.title}</dt>
              <dd className="text-lg text-slate">{value.text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="bg-mist">
        <div className="wrap grid gap-8 py-20 lg:grid-cols-12 lg:items-center">
          <h2 data-lines className="display-2 lg:col-span-5">{a.structureTitle}</h2>
          <div className="lg:col-span-6 lg:col-start-7">
            <p className="lead">{a.structure}</p>
            <Link href={href(lang, "companies")} className="text-link mt-6">{a.structureLink}<Arrow /></Link>
          </div>
        </div>
      </section>
      <Cta lang={lang} />
    </Page>
  );
}
