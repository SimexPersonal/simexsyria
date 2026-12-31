"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useRef, type ReactNode } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

/**
 * Scroll animation for one page. Elements opt in with data attributes:
 *   data-lines    heading lines rise one after another
 *   data-stagger  children fade up in sequence
 *   data-reveal   picture is uncovered along the logo's roofline
 *   data-drift    picture moves slightly inside its frame
 *   data-fold     hero halves part slightly on scroll
 * Everything is fully visible without JavaScript or with reduced motion.
 */
export function Motion({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        const all = (selector: string) => gsap.utils.toArray<HTMLElement>(selector, root.current);
        const once = (trigger: Element, start = "top 85%") => ({ trigger, start, once: true });

        all("[data-lines]").forEach((heading) => {
          SplitText.create(heading, {
            type: "lines",
            mask: "lines",
            linesClass: "split-line",
            autoSplit: true,
            onSplit: (split) => gsap.from(split.lines, { yPercent: 160, duration: 0.9, stagger: 0.1, ease: "power3.out", scrollTrigger: once(heading) }),
          });
        });
        all("[data-stagger]").forEach((group) => {
          gsap.from(group.children, { y: 28, autoAlpha: 0, duration: 0.7, stagger: 0.08, ease: "power2.out", scrollTrigger: once(group) });
        });
        all("[data-reveal]").forEach((frame) => {
          gsap.fromTo(
            frame,
            { clipPath: "polygon(0% 135%, 50% 100%, 100% 135%, 100% 135%, 0% 135%)" },
            { clipPath: "polygon(0% 0%, 50% -35%, 100% 0%, 100% 100%, 0% 100%)", duration: 1.2, ease: "power3.inOut", clearProps: "clipPath", scrollTrigger: once(frame, "top 80%") },
          );
        });
        all("[data-drift]").forEach((picture) => {
          gsap.fromTo(picture, { yPercent: -5, scale: 1.12 }, { yPercent: 5, scale: 1.12, ease: "none", scrollTrigger: { trigger: picture.parentElement, start: "top bottom", end: "bottom top", scrub: true } });
        });
        all("[data-fold]").forEach((half) => {
          gsap.to(half, { yPercent: 6 * Number(half.dataset.fold), ease: "none", scrollTrigger: { trigger: half, start: "top 80px", end: "bottom top", scrub: true } });
        });
      });
    },
    { scope: root },
  );

  return <div ref={root}>{children}</div>;
}
