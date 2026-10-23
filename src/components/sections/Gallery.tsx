"use client";

import Image from "next/image";
import { useState } from "react";
import { site } from "@/data/site";
import { img, type Photo } from "@/data/images";
import Lightbox from "../ui/Lightbox";
import { Instagram } from "../ui/Icons";

// order matters: with grid-flow-dense this tiles a 6×4 grid with no holes
// `sizes` = rendered tile width (6 columns on desktop, 2 on phones/tablets)
const S1 = "(min-width:1024px) 17vw, 50vw";
const S2 = "(min-width:1024px) 34vw, 50vw";
const tiles: { photo: Photo | null; span: string; sizes?: string; position?: string }[] = [
  { photo: img.internationalYogis, span: "col-span-2 lg:col-span-3 lg:row-span-2", sizes: "(min-width:1024px) 50vw, 100vw", position: "50% 40%" },
  { photo: null, span: "col-span-2 lg:col-span-2" },
  { photo: img.guestsPool, span: "lg:row-span-2", sizes: S1, position: "50% 70%" },
  { photo: img.breakfast, span: "lg:col-span-2", sizes: S2 },
  { photo: img.happyGuests, span: "lg:row-span-2", sizes: S1, position: "50% 30%" },
  { photo: img.expats, span: "", sizes: S1, position: "50% 35%" },
  { photo: img.awesomeFoursome, span: "lg:col-span-2 lg:row-span-2", sizes: S2, position: "50% 0%" },
  { photo: img.retreatSpace, span: "col-span-2 lg:col-span-2 lg:row-span-2", sizes: "(min-width:1024px) 34vw, 100vw" },
  { photo: img.beerFest, span: "", sizes: S1, position: "50% 40%" },
];

const photos = tiles.flatMap((t) => (t.photo ? [t.photo] : []));

export default function Gallery() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section aria-label="Gallery" className="bg-ink p-2">
      <div className="grid auto-rows-[44vw] grid-cols-2 gap-2 grid-flow-dense sm:auto-rows-[220px] lg:auto-rows-[clamp(200px,17vw,280px)] lg:grid-cols-6">
        {tiles.map((t) => {
          if (!t.photo) {
            return (
              <div key="title" className={`${t.span} flex flex-col justify-between rounded-[22px] bg-logo p-6 text-white`}>
                <h2 data-reveal className="text-[clamp(2rem,3.4vw,3.2rem)] leading-none lowercase tracking-wide">
                  life on island time
                </h2>
                <a
                  href={site.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-fit items-center gap-2 rounded-full bg-white/15 px-4 py-2 transition-colors hover:bg-white hover:text-ink"
                >
                  <Instagram width={18} height={18} /> @island_garden-huts
                </a>
              </div>
            );
          }
          const idx = photos.indexOf(t.photo);
          return (
            <button
              key={t.photo.src}
              data-scale
              onClick={() => setOpen(idx)}
              data-cursor
              className={`${t.span} group relative overflow-hidden rounded-[22px] bg-ink-3`}
              aria-label={`Open photo: ${t.photo.alt}`}
            >
              <Image
                src={t.photo.src}
                alt={t.photo.alt}
                fill
                sizes={t.sizes}
                style={{ objectPosition: t.position ?? "center" }}
                className="object-cover transition-transform duration-[1.4s] ease-soft group-hover:scale-[1.07]"
              />
              <span className="absolute inset-0 bg-ink/0 transition-colors duration-500 group-hover:bg-ink/15" />
            </button>
          );
        })}
      </div>
      <Lightbox photos={photos} index={open} onChange={setOpen} />
    </section>
  );
}
