import Image from "next/image";
import { nav, site } from "@/data/site";
import { img } from "@/data/images";
import Wordmark from "../ui/Wordmark";
import Button from "../ui/Button";
import { Facebook, Instagram, YouTube } from "../ui/Icons";
import { Sun } from "../ui/LineArt";

const socials = [
  { href: site.social.instagram, label: "Instagram", icon: Instagram },
  { href: site.social.facebook, label: "Facebook", icon: Facebook },
  { href: site.social.youtube, label: "YouTube", icon: YouTube },
];

const photo = img.barPoolChillout; // 4:3, shown whole

/**
 * Closing CTA + footer as one frame: on desktop it is exactly the screen height below the
 * fixed header, so scrolling to the end shows only this.
 */
export default function Footer() {
  return (
    <footer className="relative isolate flex flex-col overflow-hidden bg-ink text-sand fit:h-[calc(100svh-var(--header-h))]">
      {/* ── closing CTA ───────────────────────────── */}
      <div className="wrap flex min-h-0 flex-col gap-8 py-10 lg:flex-row lg:items-center lg:gap-12 fit:flex-1 fit:py-[var(--fit-gap)] fit:[container-type:size]">
        <div className="flex flex-col gap-5 lg:flex-1 lg:justify-center">
          <p data-reveal className="max-w-[11ch] text-[clamp(2.6rem,min(5.4vw,9vh),5.6rem)] leading-[0.98] tracking-[0.04em] text-logo-light lowercase">
            your island escape starts here
          </p>
          <p data-reveal className="lead max-w-sm text-sand/85">{site.tagline}.</p>
          <div data-reveal className="flex flex-wrap gap-3 pt-1">
            <Button href={site.bookingUrl}>Book your villa</Button>
            <Button href={site.yogaPackagesUrl} variant="ghost-light">
              Yoga holidays
            </Button>
          </div>
        </div>

        {/* largest exact 4:3 that fits the frame (container units), so the photo is never cropped */}
        <div data-reveal className="relative aspect-[4/3] w-full shrink-0 lg:w-[52%] fit:w-[min(62cqw,133.33cqh)]">
          <Sun className="absolute -top-4 -left-4 z-10 hidden w-11 text-[#f4cf7a] lg:block" />
          <div className="relative size-full overflow-hidden rounded-[28px] lg:rounded-tl-[140px]">
            <Image src={photo.src} alt={photo.alt} fill sizes="(min-width:1024px) 55vw, 100vw" quality={85} className="object-cover" />
          </div>
        </div>
      </div>

      {/* ── footer info ───────────────────────────── */}
      <div className="border-t border-white/10">
        <div className="wrap grid gap-8 py-8 sm:grid-cols-2 lg:grid-cols-12 lg:gap-6 lg:py-[clamp(20px,3.4vh,40px)]">
          <div className="flex flex-col gap-3 lg:col-span-5">
            <Wordmark iconSize={52} className="text-[1.2rem]" />
            <p className="text-[0.95rem] leading-relaxed text-sand/55">
              © 2026 {site.name}
              <br />
              {site.address}
            </p>
          </div>
          <nav aria-label="Footer" className="-my-2 grid w-fit grid-flow-col grid-rows-3 gap-x-16 text-sand/80 lg:col-span-4">
            {nav.map((n) => (
              <a key={n.href} href={n.href} className="flex min-h-10 w-fit items-center transition-colors hover:text-cyan">
                {n.label}
              </a>
            ))}
            <a href="#top" className="flex min-h-10 w-fit items-center transition-colors hover:text-cyan">
              Back to top
            </a>
          </nav>
          <div className="flex flex-col gap-4 lg:col-span-3">
            <a href={`mailto:${site.email}`} className="-my-2 flex min-h-11 w-fit items-center text-sand/80 transition-colors hover:text-cyan">
              {site.email}
            </a>
            <div className="flex gap-2">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="grid size-11 place-items-center rounded-full bg-white/8 transition-colors hover:bg-cyan hover:text-ink"
                >
                  <s.icon />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
