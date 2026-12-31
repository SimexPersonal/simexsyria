import Image from "next/image";
import Link from "next/link";
import { Arrow, CompanyPicture, Cta, Page, PageIntro, SiteLink } from "@/components/site/parts";
import { getContent } from "@/content";
import { companies, companyKeys, contactHref, href, phones, type CompanyKey, type Lang } from "@/lib/routes";

function CompanyMark({ lang, company }: { lang: Lang; company: CompanyKey }) {
  const { logo } = companies[company];
  const name = getContent(lang).names[company];
  if (!logo) return <p className="font-heading text-2xl">{name}</p>;
  return <Image src={logo.src} width={logo.w} height={logo.h} alt={name} sizes="280px" className="max-h-24 w-auto max-w-full object-contain" />;
}

export function CompaniesPage({ lang }: { lang: Lang }) {
  const t = getContent(lang);
  // Alternating proportions so the four companies don't read as one repeated card.
  const layout = [
    { picture: "lg:col-span-7", text: "lg:col-span-4 lg:col-start-9", ratio: "aspect-[3/2]" },
    { picture: "lg:order-2 lg:col-span-6 lg:col-start-7", text: "lg:col-span-5", ratio: "aspect-[5/4]" },
    { picture: "lg:col-span-6", text: "lg:col-span-5 lg:col-start-8", ratio: "aspect-[5/4]" },
    { picture: "lg:order-2 lg:col-span-7 lg:col-start-6", text: "lg:col-span-4", ratio: "aspect-[3/2]" },
  ];
  return (
    <Page lang={lang} page="companies" label={t.nav.companies}>
      <PageIntro title={t.companiesPage.h1} lead={t.companiesPage.lead} />
      <div className="wrap space-y-24 pb-28 lg:space-y-36 lg:pb-40">
        {companyKeys.map((key, index) => (
          <article key={key} className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-0">
            <div className={layout[index].picture}>
              <div data-reveal className={`relative overflow-hidden ${layout[index].ratio}`}>
                <CompanyPicture lang={lang} company={key} sizes="(min-width: 1024px) 55vw, 92vw" preload={index === 0} drift />
              </div>
            </div>
            <div className={layout[index].text}>
              <p className="mb-3 font-semibold text-slate">{t.companies[key].field}</p>
              <h2 className="display-2"><Link href={href(lang, key)} className="hover:underline hover:decoration-gold hover:decoration-3 hover:underline-offset-8">{t.names[key]}</Link></h2>
              <p className="lead mt-5 text-slate">{t.companies[key].short}</p>
              <div className="mt-7 flex flex-wrap items-center gap-x-8 gap-y-4">
                <Link href={href(lang, key)} className="btn btn-navy" aria-label={`${t.companyPage.open}: ${t.names[key]}`}>{t.companyPage.open}<Arrow /></Link>
                <SiteLink lang={lang} company={key} />
              </div>
            </div>
          </article>
        ))}
      </div>
      <Cta lang={lang} />
    </Page>
  );
}

const accents: Record<CompanyKey, string> = { motors: "#f15a29", trading: "#f14626", bis: "#1c75bc", rent: "#c8a84a" };
const second: Record<CompanyKey, { src: string; w: number; h: number } | null> = {
  motors: { src: "/images/parts-counter.webp", w: 424, h: 300 },
  trading: { src: "/images/oil-stream.webp", w: 1105, h: 1658 },
  bis: { src: "/images/hp-laptop.webp", w: 573, h: 487 },
  rent: null,
};

export function CompanyPage({ lang, company }: { lang: Lang; company: CompanyKey }) {
  const t = getContent(lang);
  const c = t.companies[company];
  const p = t.companyPage;
  const facts = companies[company];
  const extra = second[company];
  return (
    <Page lang={lang} page={company} parents={["companies"]} label={t.names[company]}>
      <div className="wrap grid gap-10 pb-16 pt-10 lg:grid-cols-12 lg:gap-0 lg:pb-24 lg:pt-14">
        <div className="lg:col-span-6 lg:pe-14">
          <div className={`mb-10 flex min-h-32 w-fit max-w-full items-center ${company === "bis" ? "bg-[#0b3d74] px-7 py-5" : ""}`}>
            <CompanyMark lang={lang} company={company} />
          </div>
          <h1 className="display-2"><span className="sr-only">{t.names[company]}: </span>{c.h1}</h1>
          <div className="lead mt-7 space-y-5 text-slate">{c.intro.map((text) => <p key={text}>{text}</p>)}</div>
          <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-5">
            <Link href={contactHref(lang, company)} className="btn btn-navy">{c.cta}<Arrow /></Link>
            <SiteLink lang={lang} company={company} />
          </div>
        </div>
        <div className="lg:col-span-6">
          <div className="relative aspect-[4/3] overflow-hidden border-b-8 lg:aspect-auto lg:h-full lg:min-h-[36rem]" style={{ borderColor: accents[company] }}>
            <CompanyPicture lang={lang} company={company} sizes="(min-width: 1024px) 50vw, 92vw" preload />
          </div>
        </div>
      </div>

      <section className="bg-mist">
        <div className="wrap section">
          <h2 data-lines className="display-2">{p.areas}</h2>
          <div data-stagger className={`mt-14 grid gap-x-16 gap-y-12 md:grid-cols-2 ${c.areas.length > 2 ? "lg:grid-cols-3" : ""}`}>
            {c.areas.map((area) => (
              <div key={area.title}>
                <h3 className="display-3 border-b-2 border-navy pb-4">{area.title}</h3>
                <ul>{area.items.map((item) => <li key={item} className="border-b border-navy/15 py-3.5 text-lg">{item}</li>)}</ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap section grid gap-14 lg:grid-cols-12">
        <div className={extra ? "lg:col-span-6" : "lg:col-span-9"}>
          <h2 data-lines className="display-2">{p.customers}</h2>
          <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-2 font-heading text-[clamp(1.3rem,2vw,1.75rem)] leading-relaxed text-slate">
            {c.customers.map((customer) => <li key={customer}>{customer}</li>)}
          </ul>
          <dl className="mt-14 space-y-6 border-t border-border pt-8">
            <div>
              <dt className="font-semibold">{p.officialName}</dt>
              <dd lang="ar" dir="rtl" className="mt-1 w-fit text-slate">{facts.legalName}</dd>
            </div>
            <div>
              <dt className="font-semibold">{p.contact}</dt>
              <dd className="mt-1 text-slate">
                {facts.email ? (
                  <><a className="underline" href={`mailto:${facts.email}`}><bdi>{facts.email}</bdi></a>{phones.map((phone) => <span key={phone} className="block"><a className="underline" href={`tel:${phone.replaceAll(" ", "")}`}><bdi dir="ltr">{phone}</bdi></a></span>)}</>
                ) : (
                  <Link className="underline" href={contactHref(lang, company)}>{p.viaGroup}</Link>
                )}
              </dd>
            </div>
          </dl>
        </div>
        {extra && (
          <div className="lg:col-span-4 lg:col-start-9">
            <Image src={extra.src} alt={c.alt2} width={extra.w} height={extra.h} sizes="(min-width: 1024px) 30vw, 424px" className="max-h-[34rem] w-full max-w-[424px] object-cover" />
          </div>
        )}
      </section>

      <nav aria-label={p.others} className="wrap pb-24 pt-4">
        <h2 className="mb-6 text-xl text-slate">{p.others}</h2>
        <ul className="grid gap-x-12 md:grid-cols-3">
          {companyKeys.filter((key) => key !== company).map((key) => (
            <li key={key}><Link href={href(lang, key)} className="display-3 flex items-center justify-between gap-4 border-b-2 border-navy py-4 font-heading hover:border-gold">{t.names[key]}<Arrow /></Link></li>
          ))}
        </ul>
      </nav>
      <Cta lang={lang} company={company} label={c.cta} />
    </Page>
  );
}
