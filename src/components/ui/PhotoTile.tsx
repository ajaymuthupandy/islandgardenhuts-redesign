import Image from "next/image";
import type { Photo } from "@/data/images";

type Props = {
  photo: Photo;
  sizes: string;
  className?: string;
  caption?: string;
  parallax?: number;
  position?: string;
  hover?: boolean;
  captionClassName?: string;
};

/** Image in a clipped frame; optional inner parallax drift and caption chip. */
export default function PhotoTile({ photo, sizes, className = "", caption, parallax, position = "center", hover = true, captionClassName = "bottom-3 left-3" }: Props) {
  return (
    <figure className={`group relative overflow-hidden bg-ink-3 ${className}`}>
      <div
        className={`absolute inset-x-0 ${parallax ? "-top-[12%] h-[124%]" : "inset-y-0"}`}
        {...(parallax ? { "data-parallax": parallax } : {})}
      >
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          sizes={sizes}
          style={{ objectPosition: position }}
          className={`object-cover ${hover ? "transition-transform duration-[1.4s] ease-soft group-hover:scale-[1.06]" : ""}`}
        />
      </div>
      {caption && (
        <figcaption className={`absolute ${captionClassName} rounded-full bg-ink/65 px-3.5 py-1.5 text-[0.92rem] text-white`}>
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
