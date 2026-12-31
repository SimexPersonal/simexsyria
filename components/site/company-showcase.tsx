"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";

type Item = { name: string; field: string; text: string; href: string; picture: ReactNode };

/** A list of companies beside a fixed frame that shows the one being read. */
export function CompanyShowcase({ items }: { items: Item[] }) {
  const [active, setActive] = useState(0);
  const list = useRef<HTMLOListElement>(null);

  useEffect(() => {
    // The company crossing the middle of the screen is the active one.
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && setActive(Number((entry.target as HTMLElement).dataset.index))),
      { rootMargin: "-50% 0px -50% 0px" },
    );
    list.current?.querySelectorAll("[data-index]").forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="grid lg:grid-cols-2 lg:gap-20">
      <ol ref={list}>
        {items.map((item, index) => (
          <li key={item.href} data-index={index} className="flex flex-col justify-center border-t border-border py-10 first:border-0 lg:min-h-[68vh] lg:border-0 lg:py-0">
            <div className="relative mb-7 aspect-[4/3] lg:hidden">{item.picture}</div>
            <p className="mb-3 font-semibold text-slate">{item.field}</p>
            <h3 className="display-2">
              <Link href={item.href} className="hover:underline hover:decoration-gold hover:decoration-3 hover:underline-offset-8">{item.name}</Link>
            </h3>
            <p className="lead mt-5 max-w-lg text-slate">{item.text}</p>
            <Link href={item.href} tabIndex={-1} aria-hidden className="mt-7 grid size-14 place-items-center bg-navy text-white hover:bg-gold hover:text-navy-deep">
              <ArrowRight className="size-6 rtl:-scale-x-100" />
            </Link>
          </li>
        ))}
      </ol>
      <div aria-hidden className="hidden lg:block">
        <div className="sticky top-28 h-[calc(100vh-9rem)] overflow-hidden">
          {items.map((item, index) => (
            <div key={item.href} className="rise absolute inset-0" data-on={index <= active}>{item.picture}</div>
          ))}
        </div>
      </div>
    </div>
  );
}
