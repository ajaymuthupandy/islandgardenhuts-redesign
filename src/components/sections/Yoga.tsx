import { site, yogaClasses, yogaPackages } from "@/data/site";
import { img } from "@/data/images";
import PhotoTile from "../ui/PhotoTile";
import Button from "../ui/Button";
import { ArrowUpRight, Check } from "../ui/Icons";

export default function Yoga() {
  // every package includes the same things, so they're listed once
  const included = yogaPackages[0].items;

  return (
    <section id="yoga" className="anchor screen relative overflow-hidden bg-mist">
      <div className="wrap grid gap-3 lg:grid-cols-12">
        {/* visual column */}
        <div className="relative grid grid-cols-2 gap-3 lg:col-span-6 lg:grid-rows-[minmax(0,1fr)_auto]">
          <div data-clip className="col-span-2 h-[clamp(380px,60vw,680px)] lg:h-auto lg:min-h-[420px] fit:min-h-0">
            <PhotoTile photo={img.shalaCircle} sizes="(min-width:1024px) 48vw, 100vw" parallax={0.1} className="arch h-full" />
          </div>
          <PhotoTile
            photo={img.shalaEntry}
            sizes="(min-width:1024px) 24vw, 50vw"
            caption="The shala"
            className="aspect-[4/3] rounded-[24px] fit:aspect-auto fit:h-[clamp(120px,19vh,200px)]"
          />
          <PhotoTile
            photo={img.retreatMandala}
            sizes="(min-width:1024px) 24vw, 50vw"
            caption="Flower mandala"
            className="aspect-[4/3] rounded-[24px] fit:aspect-auto fit:h-[clamp(120px,19vh,200px)]"
            position="50% 35%"
          />
          <div className="absolute top-5 -right-2 hidden size-28 overflow-hidden rounded-full border-[6px] border-mist lg:block" data-scale>
            <PhotoTile photo={img.blocksFrangipani} sizes="112px" className="size-full" hover={false} />
          </div>
        </div>

        {/* content column */}
        <div className="flex flex-col gap-4 lg:col-span-6 lg:pl-6 fit:justify-between short:gap-3">
          <div className="flex flex-col gap-3">
            <h2 data-reveal className="h-section">
              yoga in <span className="text-logo">paradise</span>
            </h2>
            <p data-reveal className="lead max-w-lg text-muted">
              An open-air Balinese shala with an alang-alang roof, woven bamboo ceiling and polished timber floor. Small classes, all levels.
            </p>
          </div>

          <div data-reveal className="rounded-[26px] bg-white p-5 short:py-4 shadow-[0_20px_50px_-30px_rgba(3,131,143,.45)] md:px-6">
            <div className="flex items-center justify-between gap-4 pb-3">
              <h3 className="text-[1.4rem] tracking-wide lowercase">daily classes</h3>
              <span className="rounded-full bg-palm/15 px-3 py-1 text-[0.9rem] text-[#3d7a18]">Drop-ins welcome</span>
            </div>
            <ul className="grid gap-3 sm:grid-cols-2">
              {yogaClasses.map((c) => (
                <li key={c.time} className="rounded-2xl bg-mist px-4 py-3">
                  <p className="text-[1.3rem] leading-tight text-teal">{c.time}</p>
                  <p className="text-[1.02rem]">{c.style}</p>
                </li>
              ))}
            </ul>
            <p className="pt-3 text-[0.95rem] text-muted short:hidden">Up to 12 guests · mats, bolsters, blocks & straps provided</p>
          </div>

          <div data-reveal className="flex flex-col gap-3">
            <div className="grid grid-cols-2 gap-3">
              {yogaPackages.map((p, i) => (
                <a
                  key={p.days}
                  href={site.yogaPackagesUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group relative flex items-center justify-between gap-2 rounded-[24px] p-4 sm:gap-3 sm:p-5 short:py-4 transition-transform duration-500 ease-soft hover:-translate-y-1 ${
                    i === 0 ? "bg-ink text-sand" : "bg-logo text-white"
                  }`}
                >
                  <span className="flex flex-col">
                    <span className="text-[2.3rem] leading-none sm:text-[2.8rem]">
                      {p.days}
                      <span className="ml-1 text-[1rem] tracking-wide sm:text-[1.1rem]">days</span>
                    </span>
                    <span className="pt-1 text-[1rem] leading-snug tracking-wide lowercase sm:text-[1.1rem]">{p.name}</span>
                  </span>
                  <span className="grid size-8 shrink-0 place-items-center rounded-full bg-white/15 max-sm:absolute max-sm:top-3 max-sm:right-3 sm:size-10 transition-transform duration-500 group-hover:rotate-45">
                    <ArrowUpRight width={18} height={18} />
                  </span>
                </a>
              ))}
            </div>
            <ul className="flex flex-wrap gap-x-4 gap-y-1.5 text-[0.98rem]">
              {included.map((it) => (
                <li key={it} className="flex items-center gap-1.5">
                  <Check width={14} height={14} className="text-teal" />
                  {it}
                </li>
              ))}
            </ul>
          </div>

          <div data-reveal className="flex flex-wrap gap-3">
            <Button href={site.yogaPackagesUrl} variant="dark">
              Book a yoga holiday
            </Button>
            <Button href={site.whatsapp} variant="ghost-dark">
              Reserve a class
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
