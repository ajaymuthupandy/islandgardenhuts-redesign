"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef } from "react";
import type { Photo } from "@/data/images";
import { ArrowRight, Close } from "./Icons";

type Props = { photos: readonly Photo[]; index: number | null; onChange: (i: number | null) => void };

/** Full-screen photo viewer using the native <dialog> (focus trap + Esc for free). */
export default function Lightbox({ photos, index, onChange }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const open = index !== null;

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  const step = useCallback(
    (dir: number) => {
      if (index === null) return;
      onChange((index + dir + photos.length) % photos.length);
    },
    [index, onChange, photos.length]
  );

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, step]);

  const photo = index !== null ? photos[index] : null;

  return (
    <dialog
      ref={ref}
      onClose={() => onChange(null)}
      onClick={(e) => e.target === e.currentTarget && onChange(null)}
      className="m-0 h-dvh max-h-none w-screen max-w-none bg-ink/95 p-0 text-sand backdrop:bg-ink/80"
    >
      {photo && (
        <div className="relative flex h-full w-full items-center justify-center p-4 md:p-12" onClick={(e) => e.target === e.currentTarget && onChange(null)}>
          <Image
            key={photo.src}
            src={photo.src}
            alt={photo.alt}
            width={photo.w}
            height={photo.h}
            sizes="100vw"
            quality={85}
            className="max-h-full w-auto max-w-full rounded-2xl object-contain"
          />
          <p className="absolute bottom-5 left-1/2 w-[min(90%,640px)] -translate-x-1/2 text-center text-sand/80">{photo.alt}</p>
          <button
            onClick={() => onChange(null)}
            className="absolute top-4 right-4 grid size-12 place-items-center rounded-full bg-white/10 hover:bg-cyan hover:text-ink"
            aria-label="Close"
          >
            <Close />
          </button>
          <button
            onClick={() => step(-1)}
            className="absolute top-1/2 left-3 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 hover:bg-cyan hover:text-ink"
            aria-label="Previous photo"
          >
            <ArrowRight className="rotate-180" />
          </button>
          <button
            onClick={() => step(1)}
            className="absolute top-1/2 right-3 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 hover:bg-cyan hover:text-ink"
            aria-label="Next photo"
          >
            <ArrowRight />
          </button>
        </div>
      )}
    </dialog>
  );
}
