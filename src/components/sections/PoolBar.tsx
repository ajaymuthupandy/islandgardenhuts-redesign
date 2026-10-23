import { barMenu, site } from "@/data/site";
import { img } from "@/data/images";
import PhotoTile from "../ui/PhotoTile";
import { Clock } from "../ui/Icons";

export default function PoolBar() {
  return (
    <section id="pool-bar" className="anchor screen relative isolate overflow-hidden bg-ink text-sand">
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(60%_50%_at_10%_10%,rgba(91,44,131,.55),transparent_70%),radial-gradient(50%_45%_at_95%_90%,rgba(21,214,232,.22),transparent_70%)]"
      />
      <div className="wrap grid gap-3 lg:grid-cols-12">
        <div className="flex flex-col gap-5 lg:col-span-5 lg:pr-8 fit:justify-center short:gap-4">
          <h2 data-reveal className="h-section">
            poolside, <span className="text-logo-light">pina colada in hand</span>
          </h2>
          <p data-reveal className="lead max-w-md text-sand/70 short:hidden">
            A crystal-clear pool, shaded day-beds and a bamboo bar pouring from breakfast to after sunset.
          </p>

          <div data-reveal className="flex flex-wrap gap-2">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/8 px-4 py-2 ring-1 ring-white/15">
              <Clock width={18} height={18} className="text-cyan" /> Open daily {site.barHours}
            </span>
            <span className="inline-flex items-center gap-2 rounded-full bg-cyan px-4 py-2 text-ink">Happy hour 5:30 – 7:30 pm</span>
          </div>

          <div className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
            {barMenu.map((g) => (
              <div key={g.group} data-reveal>
                <h3 className="border-b border-white/15 pb-2 text-[1.25rem] tracking-wider text-cyan lowercase">{g.group}</h3>
                <ul className="divide-y divide-white/8">
                  {g.items.map((it) => (
                    <li key={it.name} className="py-2 short:py-1.5">
                      <p className="text-[1.08rem] leading-snug">{it.name}</p>
                      <p className="text-[0.92rem] leading-snug text-sand/55">{it.note}</p>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="grid h-[clamp(560px,78vw,900px)] grid-cols-3 grid-rows-[1fr_1fr_0.9fr] gap-3 lg:col-span-7 lg:h-auto lg:min-h-[640px] fit:min-h-0">
          <div data-clip className="col-span-2 row-span-2">
            <PhotoTile photo={img.poolReflection} sizes="(min-width:1024px) 38vw, 66vw" parallax={0.08} className="h-full rounded-[28px] rounded-tl-[160px]" />
          </div>
          <PhotoTile
            photo={img.kimPinaColadas}
            sizes="(min-width:1024px) 19vw, 33vw"
            caption="Papa's Pina Colada"
            captionClassName="bottom-3 left-3 max-sm:hidden"
            className="rounded-[28px]"
          />
          <PhotoTile
            photo={img.espressoMartini}
            sizes="(min-width:1024px) 19vw, 33vw"
            caption="Espresso Martini"
            captionClassName="bottom-3 left-3 max-sm:hidden"
            className="rounded-[28px]"
            position="50% 40%"
          />
          <PhotoTile photo={img.poolFlowers} sizes="(min-width:1024px) 19vw, 33vw" className="rounded-[28px]" position="50% 60%" />
          <PhotoTile photo={img.beerTap} sizes="(min-width:1024px) 19vw, 33vw" className="rounded-[28px]" position="50% 35%" />
          <div data-reveal className="flex flex-col justify-end gap-1 rounded-[28px] rounded-br-[90px] bg-cyan p-3 pb-5 text-ink sm:p-4 md:p-5">
            <span className="text-[1.05rem] leading-tight md:text-[1.25rem]">
              Not staying<span className="max-sm:hidden"> with us</span>?
            </span>
            <span className="text-[0.85rem] leading-snug text-ink/75 md:text-[0.95rem]">
              <span className="sm:hidden">Breakfast IDR 90k</span>
              <span className="max-sm:hidden">Poolside breakfast for everyone, IDR 90,000.</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
