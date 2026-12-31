export type Lang = "en" | "ar";

/** One path per page. English lives at the root, Arabic under /ar. */
export const paths = {
  home: "",
  about: "/about-us",
  companies: "/our-companies",
  motors: "/our-companies/bond-motors",
  trading: "/our-companies/bond-trading",
  bis: "/our-companies/bond-integrated-system",
  rent: "/our-companies/bond-rent-car-solutions",
  sectors: "/business-sectors",
  partnerships: "/partnerships",
  insights: "/insights",
  distribution: "/insights/preparing-a-distribution-enquiry",
  oilLabel: "/insights/how-to-read-an-engine-oil-label",
  itQuotation: "/insights/preparing-an-it-equipment-quotation",
  contact: "/contact",
  privacy: "/privacy-policy",
} as const;

export type PageKey = keyof typeof paths;
export type CompanyKey = "motors" | "trading" | "bis" | "rent";
export type ArticleKey = "distribution" | "oilLabel" | "itQuotation";

export const companyKeys: CompanyKey[] = ["motors", "trading", "bis", "rent"];
export const articleKeys: ArticleKey[] = ["distribution", "oilLabel", "itQuotation"];

export const href = (lang: Lang, page: PageKey) =>
  (lang === "ar" ? "/ar" : "") + paths[page] || "/";

export const contactHref = (lang: Lang, company: CompanyKey | "group") =>
  `${href(lang, "contact")}?company=${company}`;

/** Arabic legal names are as entered in the Damascus commercial register. */
export const groupLegalName = "شركة مجموعة سيمكس التجارية المحدودة المسؤولية";

/** Facts that don't change with language. */
export const companies = {
  motors: { legalName: "بوند للسيارات لمالكها مجموعة سيمكس التجارية المحدودة المسؤولية ذات الشخص الواحد المحدودة المسؤولية", site: null, email: null, logo: { src: "/brand/bond-motors.webp", w: 601, h: 420 } },
  trading: { legalName: "بوند للتجارة والتوزيع لمالكها مجموعة سيمكس التجارية المحدودة المسؤولية الشخص الواحد المحدودة المسؤولية", site: "https://bondtrading.sy", email: "info@bondtrading.sy", logo: { src: "/brand/bond-trading.png", w: 1488, h: 556 } },
  bis: { legalName: "بوند للأنظمة المتكاملة بي اي اس مالكها شركة مجموعة سيمكس التجارية المحدودة المسؤولية ذات الشخص الواحد المحدودة المسؤولية", site: "https://bondsystems.sy", email: "info@bondsystems.sy", logo: { src: "/brand/bis-white.png", w: 1400, h: 378 } },
  // No approved logo has been supplied for this company, so its name is set in type.
  rent: { legalName: "شركة بوند رينت كار سوليوشنز ذات الشخص الواحد لمالكها مجموعة سيمكس التجارية المحدودة المسؤولية", site: null, email: null, logo: null },
} as const;

/** Published on bondtrading.sy and bondsystems.sy. */
export const phones = ["+963 11 4457444", "+963 11 4457666"];
export const qatarSite = "https://simexgroup.qa";
