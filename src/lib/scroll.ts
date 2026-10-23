import type Lenis from "lenis";
import { gsap, ScrollTrigger, FIT } from "./gsap";

let instance: Lenis | null = null;

export const setLenis = (l: Lenis | null) => {
  instance = l;
};

const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

/** Scroll position that puts a section's top right under the fixed header (via scroll-margin). */
function targetTop(el: HTMLElement) {
  let margin = parseFloat(getComputedStyle(el).scrollMarginTop) || 0;
  // on non-fit screens the notice bar slides away once scrolled, so land under the compact header
  const header = document.querySelector("header");
  if (header && !window.matchMedia(FIT).matches) {
    const notice = header.firstElementChild as HTMLElement | null;
    margin = header.offsetHeight - (notice?.offsetHeight ?? 0);
  }
  return Math.max(0, el.getBoundingClientRect().top + window.scrollY - margin);
}

/**
 * Section navigation.
 * Short hops glide; long jumps fade the page, land exactly on the section, then fade back in,
 * so the pinned gallery and reveals in between never flash past.
 */
export function navigateTo(target: string | HTMLElement) {
  const el = typeof target === "string" ? document.querySelector<HTMLElement>(target) : target;
  if (!el) return;

  const top = targetTop(el);
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!instance || reduce) {
    window.scrollTo({ top, behavior: reduce ? "auto" : "smooth" });
    return;
  }

  const distance = Math.abs(top - window.scrollY);
  if (distance <= window.innerHeight * 1.25) {
    instance.scrollTo(top, { duration: 0.9 + distance / 4000, easing: easeInOut });
    return;
  }

  const page = document.querySelector<HTMLElement>("[data-page]");
  if (!page) {
    instance.scrollTo(top, { immediate: true, force: true });
    return;
  }
  gsap.killTweensOf(page);
  gsap.to(page, {
    autoAlpha: 0,
    duration: 0.3,
    ease: "power2.in",
    onComplete: () => {
      instance?.scrollTo(targetTop(el), { immediate: true, force: true });
      ScrollTrigger.update();
      gsap.to(page, { autoAlpha: 1, duration: 0.6, ease: "power2.out", delay: 0.05, clearProps: "opacity,visibility" });
    },
  });
}
