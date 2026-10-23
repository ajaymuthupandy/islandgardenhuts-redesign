"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { reviews, site } from "@/data/site";
import { img } from "@/data/images";
import PhotoTile from "../ui/PhotoTile";
import Button from "../ui/Button";

export default function Reviews() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((n) => (n + 1) % reviews.length), 6000);
    return () => clearInterval(t);
  }, [paused]);

  return (
    <section aria-label="Guest reviews" className="section-y relative isolate overflow-hidden bg-logo text-white">
      <svg aria-hidden viewBox="0 0 200 200" className="absolute -top-24 -left-24 -z-10 w-[520px] text-white/8">
        <path fill="currentColor" d="M43.5,-63.3C55.5,-52.7,63.6,-38.5,69.4,-22.7C75.2,-6.9,78.7,10.5,73,24.3C67.3,38.1,52.4,48.3,37.1,57.6C21.8,66.9,6.1,75.3,-10.2,75.7C-26.5,76.1,-43.4,68.5,-55.6,56C-67.8,43.5,-75.3,26.1,-76,8.6C-76.7,-8.9,-70.6,-26.5,-59.6,-38.4C-48.6,-50.3,-32.7,-56.4,-17.7,-65.2C-2.7,-74,11.3,-85.5,24.9,-82.7C38.5,-79.9,31.5,-73.9,43.5,-63.3Z" transform="translate(100 100)" />
      </svg>

      <div className="wrap grid items-center gap-8 lg:grid-cols-12 lg:gap-3">
        <div
          className="lg:col-span-7 lg:pr-10"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <span aria-hidden className="block h-16 text-[7rem] leading-none text-white/35">&ldquo;</span>
          <div className="grid" aria-live="polite">
            {reviews.map((r, n) => (
              <figure
                key={r.name}
                className={`col-start-1 row-start-1 transition-[opacity,transform] ease-soft ${
                  n === i
                    ? "translate-y-0 opacity-100 delay-300 duration-600"
                    : "pointer-events-none -translate-y-2 opacity-0 delay-0 duration-300"
                }`}
                aria-hidden={n !== i}
              >
                <blockquote className="text-[clamp(2rem,4.4vw,4rem)] leading-[1.08] tracking-wide lowercase">{r.quote}</blockquote>
                <figcaption className="mt-6 text-[1.15rem] text-white/80">
                  {r.name}, {r.from}
                </figcaption>
              </figure>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-6">
            <div className="-mx-2 flex" role="tablist" aria-label="Choose review">
              {reviews.map((r, n) => (
                <button
                  key={r.name}
                  role="tab"
                  aria-selected={n === i}
                  aria-label={`Review from ${r.name}`}
                  onClick={() => setI(n)}
                  className="group grid h-11 min-w-11 place-items-center"
                >
                  <span
                    className={`block h-2.5 rounded-full transition-all duration-500 ${
                      n === i ? "w-10 bg-white" : "w-2.5 bg-white/40 group-hover:bg-white/70"
                    }`}
                  />
                </button>
              ))}
            </div>
            <Button href={site.bookingUrl} variant="light">
              Stay with us
            </Button>
            <a
              href={site.google.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 text-white/90 transition-colors hover:text-white"
            >
              <span className="text-[1.3rem] leading-none text-[#ffd76a]" aria-hidden>
                ★
              </span>
              <span>
                <b className="font-normal text-white">{site.google.rating}</b> on Google · {site.google.reviews} reviews
              </span>
            </a>
          </div>
        </div>

        <div className="relative grid grid-cols-5 gap-3 lg:col-span-5">
          <PhotoTile photo={img.bedHoneymoon} sizes="(min-width:1024px) 25vw, 60vw" parallax={0.1} className="col-span-3 aspect-[3/4] blob-b" />
          <div className="col-span-2 flex flex-col gap-3">
            <PhotoTile photo={img.pinaColadaCheers} sizes="(min-width:1024px) 16vw, 40vw" className="aspect-square rounded-[24px]" />
            <div className="flex flex-1 flex-col justify-between gap-3 rounded-[24px] bg-white/12 p-3 ring-1 ring-white/20 sm:gap-4 sm:p-4">
              <Image src="/brand/icon.png" alt="" width={72} height={56} className="w-12 brightness-0 invert sm:w-[72px]" />
              <p className="text-[0.95rem] leading-snug sm:text-[1.05rem]">
                Hosted by Brett &amp; Paula<span className="max-sm:hidden"> and the Lembongan team</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
