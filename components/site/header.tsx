"use client";

import { ChevronDown, Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import type { Content } from "@/content/en";

type NavLink = { label: string; href: string };
type Props = {
  ui: Content["ui"];
  home: string;
  links: NavLink[];
  companies: (NavLink & { note: string })[];
  companiesHref: string;
  partnerHref: string;
};

/** Current path, always ending in a slash like every link on the site. */
const usePath = () => usePathname().replace(/\/?$/, "/");

function LanguageLink({ ui, className }: { ui: Content["ui"]; className?: string }) {
  const pathname = usePath();
  const arabic = pathname.startsWith("/ar/");
  const target = arabic ? pathname.slice(3) : `/ar${pathname}`;
  const lang = arabic ? "en" : "ar";
  return (
    // A plain link: each language has its own document, so this is a full page load.
    <a href={target} lang={lang} hrefLang={lang} className={className}>
      {ui.otherLang}
    </a>
  );
}

export function Header({ ui, home, links, companies, companiesHref, partnerHref }: Props) {
  const pathname = usePath();
  const [open, setOpen] = useState(false);
  const [sheet, setSheet] = useState(false);
  const menu = useRef<HTMLLIElement>(null);
  const current = (href: string) => (pathname === href ? "page" : pathname.startsWith(href) ? "true" : undefined);

  useEffect(() => {
    if (!open) return;
    const outside = (event: Event) => !menu.current?.contains(event.target as Node) && setOpen(false);
    const escape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      menu.current?.querySelector("button")?.focus();
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-white">
      <div className="wrap flex h-20 items-center justify-between gap-6">
        <Link href={home} className="shrink-0">
          <Image src="/brand/simex.png" width={390} height={133} alt={ui.brand} className="h-12 w-auto" loading="eager" />
        </Link>

        <nav aria-label={ui.nav} className="hidden xl:block">
          <ul className="flex items-center gap-7 text-[0.95rem]">
            {links.map((link) => (
              <li key={link.href} className="relative flex items-center" ref={link.href === companiesHref ? menu : undefined}>
                <Link
                  href={link.href}
                  aria-current={current(link.href)}
                  className="border-b-2 border-transparent py-2 hover:border-gold aria-[current]:border-gold"
                >
                  {link.label}
                </Link>
                {link.href === companiesHref && (
                  <>
                    <button type="button" aria-label={ui.showCompanies} aria-expanded={open} aria-controls="companies-menu" onClick={() => setOpen(!open)} className="ms-0.5 grid size-8 place-items-center">
                      <ChevronDown aria-hidden className={`size-4 transition-transform ${open ? "rotate-180" : ""}`} />
                    </button>
                    <ul id="companies-menu" hidden={!open} className="absolute start-0 top-full mt-5 w-96 border border-border bg-white shadow-xl shadow-navy/10">
                      {companies.map((company) => (
                        <li key={company.href} className="border-b border-border last:border-0">
                          <Link href={company.href} aria-current={current(company.href)} onClick={() => setOpen(false)} className="block px-6 py-4 hover:bg-mist aria-[current]:bg-mist">
                            <span className="block font-semibold">{company.label}</span>
                            <span className="block text-sm text-slate">{company.note}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3 sm:gap-5">
          <LanguageLink ui={ui} className="px-2 py-2 font-semibold hover:underline" />
          <Link href={partnerHref} className="btn btn-navy hidden min-h-11! px-5! py-2! text-[0.95rem] md:inline-flex">
            {ui.partner}
          </Link>
          <Sheet open={sheet} onOpenChange={setSheet}>
            <SheetTrigger className="grid size-11 place-items-center border border-border xl:hidden" aria-label={ui.menu}>
              <Menu aria-hidden className="size-6" />
            </SheetTrigger>
            <SheetContent side={home === "/ar/" ? "left" : "right"} showCloseButton={false} className="w-full! overflow-y-auto sm:max-w-md!">
              <div className="flex h-20 shrink-0 items-center justify-between px-5">
                <SheetTitle className="text-lg">{ui.menu}</SheetTitle>
                <SheetClose className="grid size-11 place-items-center border border-border" aria-label={ui.close}>
                  <X aria-hidden className="size-6" />
                </SheetClose>
              </div>
              <nav aria-label={ui.nav} className="px-5 pb-10">
                <ul>
                  {links.map((link) => (
                    <li key={link.href} className="border-t border-border py-1">
                      <Link href={link.href} onClick={() => setSheet(false)} aria-current={current(link.href)} className="display-3 block py-3 font-heading">
                        {link.label}
                      </Link>
                      {link.href === companiesHref && (
                        <ul className="pb-3 ps-4">
                          {companies.map((company) => (
                            <li key={company.href}>
                              <Link href={company.href} onClick={() => setSheet(false)} aria-current={current(company.href)} className="block py-2.5 text-base text-slate aria-[current]:font-semibold aria-[current]:text-navy">
                                {company.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </li>
                  ))}
                </ul>
                <Link href={partnerHref} onClick={() => setSheet(false)} className="btn btn-navy mt-6 w-full text-base">
                  {ui.partner}
                </Link>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
