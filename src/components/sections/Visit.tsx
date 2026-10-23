import { route, site } from "@/data/site";
import type { ComponentType, SVGProps } from "react";
import { Clock, Mail, Phone, Pin, WhatsApp, ArrowUpRight } from "../ui/Icons";
import MapFrame from "../ui/MapFrame";

// `phone` = classes for <640px: WhatsApp and Email take full rows so the address never breaks
type Tile = { icon: ComponentType<SVGProps<SVGSVGElement>>; label: string; value: string; href: string; accent?: boolean; phone?: string };

const tiles: Tile[] = [
  { icon: WhatsApp, label: "WhatsApp", value: "Fastest reply", href: site.whatsapp, accent: true, phone: "max-sm:col-span-2" },
  { icon: Mail, label: "Email", value: site.email, href: `mailto:${site.email}`, phone: "max-sm:order-last max-sm:col-span-2" },
  ...site.phones.map((p) => ({ icon: Phone, label: p.label, value: p.display, href: `tel:${p.tel}` })),
];

export default function Visit() {
  return (
    <section id="visit" className="anchor screen bg-sand">
      <div className="wrap grid gap-3 lg:grid-cols-12">
        <div className="flex flex-col gap-5 lg:col-span-5 lg:pr-6 fit:justify-between short:gap-3">
          <h2 data-reveal className="h-section">
            getting here is <span className="text-logo">half the fun</span>
          </h2>

          {/* boat route: vertical on phones, a 3-step row from sm up */}
          <ol className="relative grid gap-5 pl-12 sm:grid-cols-3 sm:gap-4 sm:pt-12 sm:pl-0 short:pt-11">
            <span
              aria-hidden
              className="absolute top-3 bottom-3 left-[17px] w-0.5 rounded bg-gradient-to-b from-violet via-indigo to-cyan sm:top-[17px] sm:right-4 sm:bottom-auto sm:left-4 sm:h-0.5 sm:w-auto sm:bg-gradient-to-r"
            />
            {route.map((r, i) => (
              <li key={r.step} data-reveal className="relative">
                <span className="absolute top-0 -left-12 grid size-9 place-items-center rounded-full bg-ink text-cyan ring-4 ring-sand sm:-top-12 sm:left-0">
                  {i + 1}
                </span>
                <p className="text-[1.25rem] leading-tight">{r.step}</p>
                <p className="text-[0.98rem] leading-snug text-muted short:text-[0.9rem]">{r.detail}</p>
              </li>
            ))}
          </ol>

          <ul className="grid grid-cols-2 gap-3">
            {tiles.map((t) => (
              <li key={t.label} data-reveal className={t.phone}>
                <a
                  href={t.href}
                  {...(t.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className={`group flex h-full flex-col gap-3 rounded-[22px] p-4 transition-colors short:gap-1 short:px-3 short:py-2.5 duration-300 ${
                    t.accent ? "bg-ink text-sand hover:bg-ink-3" : "bg-white ring-1 ring-ink/8 hover:ring-cyan"
                  }`}
                >
                  <span className="flex items-center justify-between">
                    <t.icon width={22} height={22} className={t.accent ? "text-[#25D366]" : "text-teal"} />
                    <ArrowUpRight width={16} height={16} className="opacity-40 transition-transform group-hover:rotate-45 group-hover:opacity-100" />
                  </span>
                  <span>
                    <span className={`block text-[0.9rem] ${t.accent ? "text-sand/60" : "text-muted"}`}>{t.label}</span>
                    <span className="block text-[1.02rem] leading-snug break-words">{t.value}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <div data-reveal className="flex flex-wrap gap-x-6 gap-y-2 text-muted short:gap-y-1 short:text-[0.95rem]">
            <span className="inline-flex items-center gap-2">
              <Clock width={18} height={18} className="text-teal" /> Reception {site.receptionHours}
            </span>
            <span className="inline-flex items-center gap-2">
              <Pin width={18} height={18} className="text-teal" /> {site.address}
            </span>
          </div>
        </div>

        {/* clip-path (not just border-radius) so the composited iframe is clipped to the rounded shape too */}
        <div
          data-reveal
          className="relative min-h-[420px] overflow-hidden bg-mist bg-[radial-gradient(circle_at_50%_45%,rgba(21,214,232,.25),transparent_55%)] [clip-path:inset(0_round_28px)] lg:col-span-7 lg:[clip-path:inset(0_round_28px_180px_28px_28px)] fit:min-h-0"
        >
          <MapFrame src={site.mapEmbed} title="Map to Island Garden Huts & Yoga Shala" className="absolute inset-0 [filter:saturate(.85)_contrast(1.02)]" />
          <a
            href={site.directions}
            target="_blank"
            rel="noopener noreferrer"
            className="absolute top-4 left-4 inline-flex min-h-12 items-center gap-2 rounded-full bg-ink px-5 text-sand shadow-lg transition-colors hover:bg-cyan hover:text-ink"
          >
            <Pin width={18} height={18} /> Get directions
          </a>
        </div>
      </div>
    </section>
  );
}
