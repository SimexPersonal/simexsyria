import { ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { getContent } from "@/content";
import { companies, companyKeys, contactHref, groupLegalName, href, qatarSite, type CompanyKey, type Lang, type PageKey } from "@/lib/routes";
import { absolute } from "@/lib/seo";
import { Motion } from "./motion";

export const Arrow = () => <ArrowRight aria-hidden className="arrow size-5" />;

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

export function OrganizationJsonLd({ lang }: { lang: Lang }) {
  const t = getContent(lang);
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "Organization",
        "@id": absolute("/") + "#organization",
        name: t.names.group,
        legalName: groupLegalName,
        url: absolute(href(lang, "home")),
        logo: absolute("/brand/simex-vertical.png"),
        description: t.meta.home[1],
        foundingDate: "2025-09-03",
        subOrganization: companyKeys.map((key) => ({
          "@type": "Organization",
          name: t.names[key],
          legalName: companies[key].legalName,
          url: companies[key].site ?? absolute(href(lang, key)),
        })),
      }}
    />
  );
}

/** Page wrapper with breadcrumbs (visible and structured) and scroll animation. */
export function Page({ lang, page, parents = [], label, children }: { lang: Lang; page: PageKey; parents?: PageKey[]; label: string; children: ReactNode }) {
  const t = getContent(lang);
  const crumbs = [
    { label: t.ui.home, path: href(lang, "home") },
    ...parents.map((key) => ({ label: t.nav[key as keyof typeof t.nav], path: href(lang, key) })),
    { label, path: href(lang, page) },
  ];
  return (
    <Motion>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: crumbs.map((crumb, index) => ({ "@type": "ListItem", position: index + 1, name: crumb.label, item: absolute(crumb.path) })),
        }}
      />
      <nav aria-label={t.ui.breadcrumb} className="wrap pt-8 text-sm text-slate">
        <ol className="flex flex-wrap gap-x-2 gap-y-1">
          {crumbs.map((crumb, index) => (
            <li key={crumb.path} className="flex gap-2">
              {index > 0 && <span aria-hidden>/</span>}
              {index < crumbs.length - 1 ? <Link href={crumb.path} className="underline-offset-4 hover:underline">{crumb.label}</Link> : <span aria-current="page">{crumb.label}</span>}
            </li>
          ))}
        </ol>
      </nav>
      {children}
    </Motion>
  );
}

export function PageIntro({ title, lead, children }: { title: string; lead: string; children?: ReactNode }) {
  return (
    <div className="wrap grid gap-8 pb-16 pt-10 lg:grid-cols-12 lg:items-end lg:pb-24 lg:pt-16">
      <h1 data-lines className="display-1 lg:col-span-7">{title}</h1>
      <div className="lg:col-span-4 lg:col-start-9">
        <p className="lead text-slate">{lead}</p>
        {children}
      </div>
    </div>
  );
}

export function Cta({ lang, company = "group", label }: { lang: Lang; company?: CompanyKey | "group"; label?: string }) {
  const t = getContent(lang);
  return (
    <section className="bg-navy text-white">
      <div className="wrap section grid gap-10 lg:grid-cols-12 lg:items-end">
        <h2 data-lines className="display-2 lg:col-span-7">{t.cta.title}</h2>
        <div className="lg:col-span-4 lg:col-start-9">
          <p className="lead text-white/85">{t.cta.text}</p>
          <Link href={contactHref(lang, company)} className="btn btn-gold mt-8">{label ?? t.cta.button}<Arrow /></Link>
        </div>
      </div>
    </section>
  );
}

export function SiteLink({ lang, company }: { lang: Lang; company: CompanyKey }) {
  const t = getContent(lang);
  const site = companies[company].site;
  if (!site) return null;
  return (
    <a href={site} target="_blank" rel="noopener" className="text-link">
      {t.ui.visit} <bdi>{site.replace("https://", "")}</bdi>
      <span className="sr-only">({t.ui.newTab})</span>
      <ArrowUpRight aria-hidden className="size-5 flex-none rtl:-scale-x-100" />
    </a>
  );
}

export function QatarLink({ lang }: { lang: Lang }) {
  const t = getContent(lang);
  return (
    <a href={qatarSite} target="_blank" rel="noopener" className="text-link">
      {t.about.qatarLink}<span className="sr-only">({t.ui.newTab})</span>
      <ArrowUpRight aria-hidden className="size-5 flex-none rtl:-scale-x-100" />
    </a>
  );
}

const visuals: Record<CompanyKey, { src: string; field: string; contain?: boolean }> = {
  motors: { src: "/images/car-carrier.webp", field: "bg-mist" },
  trading: { src: "/images/workshop-oil.webp", field: "bg-mist" },
  bis: { src: "/images/hp-devices.webp", field: "bg-[#d2e3f2]", contain: true },
  rent: { src: "/images/light-vehicle.webp", field: "bg-mist" },
};

export function CompanyPicture({ lang, company, sizes, preload, drift }: { lang: Lang; company: CompanyKey; sizes: string; preload?: boolean; drift?: boolean }) {
  const { src, field, contain } = visuals[company];
  return (
    <div className={`absolute inset-0 overflow-hidden ${field}`}>
      <div className="absolute inset-0" data-drift={drift && !contain ? "" : undefined}>
        <Image src={src} alt={getContent(lang).companies[company].alt} fill sizes={sizes} preload={preload} className={contain ? "object-contain p-[8%]" : "object-cover"} />
      </div>
    </div>
  );
}
