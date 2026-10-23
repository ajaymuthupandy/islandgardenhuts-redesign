"use client";

import Image from "next/image";
import { useRef } from "react";
import { site, villaFeatures } from "@/data/site";
import { img, type Photo } from "@/data/images";
import Button from "../ui/Button";
import { Check, WhatsApp } from "../ui/Icons";
import { gsap, useGSAP, DESKTOP } from "@/lib/gsap";

// pin just below the fixed header (its height is published as --header-h by <Nav>)
const headerH = () => parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--header-h")) || 72;

const cards: { photo: Photo; caption: string; wide?: boolean }[] = [
  { photo: img.insideRoom, caption: "Timber, linen & netting" },
  { photo: img.villaBed, caption: "King-size comfort" },
  { photo: img.villasPath, caption: "Seven villas in the garden", wide: true },
  { photo: img.room2Bathroom, caption: "Open-air bathroom" },
  { photo: img.viewBalcony, caption: "Your balcony view" },
  { photo: img.coffeeBalcony, caption: "Coffee on the balcony" },
  { photo: img.lawn, caption: "Frangipani lawn", wide: true },
];

const perks = ["Breakfast every morning", "Pickup from Mushroom Bay", "Pool, bar & daily yoga"];

export default function Villas() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(DESKTOP, () => {
        const track = root.current!.querySelector<HTMLElement>("[data-track]")!;
        const distance = () => Math.max(0, track.scrollWidth - window.innerWidth);
        const tween = gsap.to(track, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: "[data-pin]",
            pin: true,
            start: () => `top ${headerH()}px`,
            end: () => `+=${distance()}`,
            scrub: 1,
            invalidateOnRefresh: true,
            anticipatePin: 1,
          },
        });
        gsap.fromTo(
          "[data-progress]",
          { scaleX: 0 },
          { scaleX: 1, ease: "none", scrollTrigger: { trigger: "[data-pin]", start: () => `top ${headerH()}px`, end: () => `+=${distance()}`, scrub: 1 } }
        );
        // gentle counter-drift inside each card
        gsap.utils.toArray<HTMLElement>("[data-card-img]").forEach((el) => {
          gsap.fromTo(
            el,
            { xPercent: -5 },
            {
              xPercent: 5,
              ease: "none",
              scrollTrigger: { trigger: el.parentElement, containerAnimation: tween, start: "left right", end: "right left", scrub: true },
            }
          );
        });
      });
      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <section ref={root} id="villas" className="anchor relative bg-ink text-sand">
      <div
        data-pin
        className="relative py-[var(--section-y)] fit:flex fit:h-[calc(100svh-var(--header-h))] fit:flex-col fit:overflow-hidden fit:pt-[var(--fit-gap)] fit:pb-[calc(var(--fit-gap)+20px)] fit:motion-reduce:overflow-x-auto"
      >
        <div data-track className="will-change-transform fit:flex fit:min-h-0 fit:w-max fit:flex-1 fit:items-stretch fit:gap-3 fit:px-[var(--gutter)]">
          <div className="wrap flex flex-col gap-5 fit:w-[min(520px,36vw)] fit:shrink-0 fit:justify-center fit:px-0 fit:pr-10">
            <h2 data-reveal className="h-section">
              seven villas, <span className="text-logo-light">one quiet garden</span>
            </h2>
            <p data-reveal className="lead max-w-md text-sand/70">
              Spacious, air-conditioned and wrapped in frangipani. Wake up, step onto your balcony, and the day is yours.
            </p>
            <ul data-reveal className="grid grid-cols-2 gap-x-4 gap-y-3">
              {villaFeatures.map((f) => (
                <li key={f} className="flex items-center gap-2.5 text-[1.02rem]">
                  <span className="grid size-6 shrink-0 place-items-center rounded-full bg-cyan/15 text-cyan">
                    <Check width={14} height={14} />
                  </span>
                  {f}
                </li>
              ))}
            </ul>
            <div data-reveal className="pt-1">
              <Button href={site.bookingUrl}>Check availability</Button>
            </div>
          </div>

          <ul className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-3 overflow-x-auto px-[var(--gutter)] fit:mt-0 fit:snap-none fit:overflow-visible fit:px-0">
            {cards.map((c, i) => (
              <li
                key={c.photo.src}
                className={`relative shrink-0 snap-start overflow-hidden ${
                  c.wide ? "aspect-[4/3] w-[86vw]" : "aspect-[3/4] w-[72vw]"
                } fit:h-full fit:w-auto ${i % 3 === 1 ? "rounded-[28px] fit:rounded-t-[200px]" : "rounded-[28px]"}`}
              >
                <div data-card-img className="absolute inset-y-0 -left-[6%] w-[112%] will-change-transform">
                  <Image
                    src={c.photo.src}
                    alt={c.photo.alt}
                    fill
                    sizes={c.wide ? "(min-width:1024px) 78vw, 96vw" : "(min-width:1024px) 46vw, 80vw"}
                    className="object-cover"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
                <span className="absolute bottom-4 left-5 text-[1.25rem] text-white">{c.caption}</span>
              </li>
            ))}
            <li className="flex aspect-[3/4] w-[72vw] shrink-0 snap-start flex-col justify-between rounded-[28px] bg-logo p-7 fit:h-full fit:w-auto">
              <p className="text-[clamp(2rem,3vw,2.8rem)] leading-[1.05] tracking-wide text-white lowercase">your balcony is waiting</p>
              <ul className="flex flex-col gap-3 text-[1.05rem] text-white/90">
                {perks.map((p) => (
                  <li key={p} className="flex items-center gap-2.5">
                    <span className="grid size-6 shrink-0 place-items-center rounded-full bg-white/20">
                      <Check width={14} height={14} />
                    </span>
                    {p}
                  </li>
                ))}
              </ul>
              <div className="flex flex-col gap-3">
                <Button href={site.bookingUrl} variant="light">
                  Book direct
                </Button>
                <Button href={site.whatsapp} variant="ghost-light" icon={<WhatsApp width={18} height={18} />}>
                  Ask on WhatsApp
                </Button>
              </div>
            </li>
          </ul>
        </div>
        <div className="absolute inset-x-[var(--gutter)] bottom-[calc(var(--fit-gap)/2+6px)] hidden h-px bg-white/15 fit:block">
          <div data-progress className="h-full origin-left bg-cyan" />
        </div>
      </div>
    </section>
  );
}
