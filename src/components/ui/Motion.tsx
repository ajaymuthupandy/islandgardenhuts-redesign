"use client";

import { gsap, ScrollTrigger, useGSAP, MOTION_OK } from "@/lib/gsap";

/**
 * Page-wide scroll motion driven by data attributes:
 *  data-reveal            fade + rise when scrolled into view (siblings batch-stagger)
 *  data-parallax="0.15"   drift on scroll (fraction of element height)
 *  data-clip              clip-path wipe-in from the bottom
 *  data-scale             gentle scale-in for image tiles
 */
export default function Motion() {
  useGSAP(() => {
    const mm = gsap.matchMedia();

    mm.add(MOTION_OK, () => {
      ScrollTrigger.batch("[data-reveal]", {
        start: "top 88%",
        once: true,
        onEnter: (els) =>
          gsap.fromTo(
            els,
            { autoAlpha: 0, y: 36 },
            { autoAlpha: 1, y: 0, duration: 0.85, stagger: 0.06, overwrite: true }
          ),
      });
      gsap.set("[data-reveal]", { autoAlpha: 0, y: 36 });

      gsap.utils.toArray<HTMLElement>("[data-clip]").forEach((el) => {
        gsap.fromTo(
          el,
          { clipPath: "inset(18% 8% 0% 8% round 32px)" },
          {
            clipPath: "inset(0% 0% 0% 0% round 0px)",
            ease: "none",
            scrollTrigger: { trigger: el, start: "top 95%", end: "top 35%", scrub: 0.6 },
          }
        );
      });

      ScrollTrigger.batch("[data-scale]", {
        start: "top 92%",
        once: true,
        onEnter: (els) =>
          gsap.fromTo(
            els,
            { autoAlpha: 0, scale: 0.92 },
            { autoAlpha: 1, scale: 1, duration: 0.9, stagger: 0.05, overwrite: true }
          ),
      });
      gsap.set("[data-scale]", { autoAlpha: 0, scale: 0.92 });

      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
        const speed = parseFloat(el.dataset.parallax || "0.12");
        gsap.fromTo(
          el,
          { yPercent: -speed * 50 },
          {
            yPercent: speed * 50,
            ease: "none",
            scrollTrigger: { trigger: el.parentElement ?? el, start: "top bottom", end: "bottom top", scrub: true },
          }
        );
      });

      // refresh once fonts + images have settled
      document.fonts?.ready.then(() => ScrollTrigger.refresh());
      window.addEventListener("load", () => ScrollTrigger.refresh(), { once: true });
    });

    return () => mm.revert();
  });

  return null;
}
