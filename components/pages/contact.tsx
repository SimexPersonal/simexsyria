import { Suspense } from "react";
import { EnquiryForm, EnquiryFormFromUrl } from "@/components/site/enquiry-form";
import { Page, PageIntro, SiteLink } from "@/components/site/parts";
import { getContent } from "@/content";
import { companies, phones, type Lang } from "@/lib/routes";
import { Sections } from "./insights";

export function ContactPage({ lang }: { lang: Lang }) {
  const t = getContent(lang);
  const c = t.contactPage;
  const direct = (["trading", "bis"] as const).map((key) => ({ key, label: t.names[key], email: companies[key].email }));
  const form = { lang, t: t.form, names: t.names, contacts: direct.map(({ label, email }) => ({ label, email })), phones };
  return (
    <Page lang={lang} page="contact" label={t.nav.contact}>
      <PageIntro title={c.h1} lead={c.lead} />
      <div className="wrap grid gap-16 pb-28 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <Suspense fallback={<EnquiryForm {...form} />}><EnquiryFormFromUrl {...form} /></Suspense>
        </div>
        <aside className="lg:col-span-4 lg:col-start-9">
          <h2 className="display-3">{c.directTitle}</h2>
          {direct.map(({ key, label, email }) => (
            <div key={key} className="mt-6 border-t border-border pt-6">
              <h3 className="font-sans text-lg font-semibold">{label}</h3>
              <p className="my-2"><a className="underline" href={`mailto:${email}`}><bdi>{email}</bdi></a></p>
              <SiteLink lang={lang} company={key} />
            </div>
          ))}
          <div className="mt-6 border-t border-border pt-6">
            <p className="font-semibold">{c.phoneNote}</p>
            <ul className="mt-2">{phones.map((phone) => <li key={phone}><a className="inline-block py-1 underline" href={`tel:${phone.replaceAll(" ", "")}`}><bdi dir="ltr">{phone}</bdi></a></li>)}</ul>
            <p className="mt-5 font-semibold">{c.addressLabel}</p>
            <address className="mt-1 not-italic text-slate">{c.address}</address>
          </div>
        </aside>
      </div>
      <section className="bg-mist">
        <div className="wrap section grid gap-10 lg:grid-cols-12">
          <h2 data-lines className="display-2 lg:col-span-4">{c.faqTitle}</h2>
          <dl className="lg:col-span-7 lg:col-start-6">
            {c.faq.map((item) => <div key={item.q} className="border-b border-navy/15 py-6 first:pt-0"><dt className="text-xl font-semibold">{item.q}</dt><dd className="mt-2 text-lg text-slate">{item.a}</dd></div>)}
          </dl>
        </div>
      </section>
    </Page>
  );
}

export function PrivacyPage({ lang }: { lang: Lang }) {
  const t = getContent(lang);
  return (
    <Page lang={lang} page="privacy" label={t.nav.privacy}>
      <div className="wrap pb-28 pt-10 text-lg">
        <h1 className="display-1">{t.privacyPage.h1}</h1>
        <p className="lead mt-6 max-w-[42rem] text-slate">{t.privacyPage.lead}</p>
        <div className="max-w-[42rem]"><Sections sections={t.privacyPage.sections} /></div>
        <p className="mt-12 text-base text-slate">{t.privacyPage.updated}</p>
      </div>
    </Page>
  );
}
