"use client";

import Image from "next/image";
import { useRef } from "react";
import { facts, site } from "@/data/site";
import { img } from "@/data/images";
import Button from "../ui/Button";
import { gsap, SplitText, useGSAP, MOTION_OK } from "@/lib/gsap";

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const split = SplitText.create("[data-hero-title]", {
          type: "lines",
          mask: "lines",
          linesClass: "text-logo-light pb-[0.08em]",
        });
        // un-hide synchronously so the .from() tweens below record opacity 1 as their end state
        gsap.set("[data-hero]", { autoAlpha: 1 });
        const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
        tl.fromTo("[data-hero-img]", { scale: 1.18 }, { scale: 1.04, duration: 2.6, ease: "power2.out" }, 0)
          .from(split.lines, { yPercent: 115, duration: 1.4, stagger: 0.12 }, 0.2)
          .from("[data-hero-fade]", { autoAlpha: 0, y: 24, duration: 1.1, stagger: 0.1 }, 0.7)
          .from("[data-hero-fact]", { autoAlpha: 0, y: 30, duration: 1, stagger: 0.08 }, 0.9);

        // drift on scroll
        gsap.to("[data-hero-media]", {
          yPercent: 18,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
        });
        gsap.to("[data-hero-content]", {
          yPercent: -12,
          autoAlpha: 0.2,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "30% top", end: "bottom top", scrub: true },
        });
        return () => split.revert();
      });
      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <section ref={root} id="top" className="relative isolate flex min-h-[640px] flex-col overflow-hidden bg-ink text-white h-svh">
      <div data-hero-media className="absolute inset-0 -z-10">
        <div data-hero-img className="absolute inset-0">
          <Image
            src={img.poolNight.src}
            alt={img.poolNight.alt}
            fill
            preload
            quality={85}
            sizes="100vw"
            className="object-cover object-[50%_60%]"
          />
        </div>
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(22,22,22,.35)_0%,rgba(22,22,22,0)_30%,rgba(22,22,22,.25)_55%,rgba(22,22,22,.9)_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(90%_70%_at_0%_100%,rgba(22,22,22,.85),rgba(22,22,22,.35)_55%,transparent)]" />
      </div>

      {/* rotating seal */}
      <div data-hero className="pointer-events-none absolute top-[22%] right-[var(--gutter)] hidden size-36 lg:block" aria-hidden>
        <svg viewBox="0 0 200 200" className="size-full animate-[spin_24s_linear_infinite] text-white [filter:drop-shadow(0_1px_6px_rgba(0,0,0,.65))]">
          <defs>
            <path id="seal" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
          </defs>
          <text fontSize="19" letterSpacing="3.5" fill="currentColor">
            <textPath href="#seal">nusa lembongan · bali · indonesia ·</textPath>
          </text>
        </svg>
        <Image src="/brand/icon.png" alt="" width={64} height={50} className="absolute inset-0 m-auto" />
      </div>

      <div data-hero-content className="wrap flex flex-1 flex-col justify-end pt-32 pb-8 md:pb-12">
        <h1 data-hero data-hero-title className="h-display max-w-[14ch] text-logo-light [filter:drop-shadow(0_2px_16px_rgba(0,0,0,.55))]">
          island garden huts <br />&amp; yoga shala
        </h1>
        <div className="mt-6 flex flex-col gap-6 md:mt-8 md:flex-row md:items-end md:justify-between">
          <p data-hero data-hero-fade className="lead max-w-md text-white/90 [text-shadow:0_1px_12px_rgba(0,0,0,.6)]">
            {site.tagline}. Seven garden villas, a poolside bar and daily yoga, 500 m from Mushroom Bay.
          </p>
          <div data-hero data-hero-fade className="flex flex-wrap gap-3">
            <Button href={site.bookingUrl}>Book your villa</Button>
            <Button href={site.yogaPackagesUrl} variant="ghost-light">
              Yoga holidays
            </Button>
          </div>
        </div>
      </div>

      <div className="relative border-t border-white/15 bg-ink/70">
        <ul className="wrap grid grid-cols-2 lg:grid-cols-4">
          {facts.map((f, i) => (
            <li
              key={f.label}
              data-hero
              data-hero-fact
              className={`flex flex-col py-3.5 md:flex-row md:items-baseline md:gap-2 lg:py-5 ${i % 2 ? "pl-4 lg:pl-6" : "lg:pl-6"} ${
                i > 0 ? "lg:border-l lg:border-white/15" : "lg:pl-0"
              } ${i % 2 ? "border-l border-white/15" : ""} ${i > 1 ? "border-t border-white/10 lg:border-t-0" : ""}`}
            >
              <span className="text-[1.5rem] leading-tight whitespace-nowrap text-cyan md:text-[2rem]">{f.value}</span>
              <span className="text-[0.95rem] text-white/75 md:text-base">{f.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
