import { islandHighlights } from "@/data/site";
import { img } from "@/data/images";
import PhotoTile from "../ui/PhotoTile";

export default function Island() {
  return (
    <section id="island" className="anchor screen relative overflow-hidden bg-sand">
      <div className="wrap grid gap-3 lg:grid-cols-12">
        <div className="flex flex-col gap-5 lg:col-span-5 lg:pr-6 fit:min-h-0">
          <h2 data-reveal className="h-section">
            slow days on <span className="text-logo">nusa lembongan</span>
          </h2>
          <p data-reveal className="lead max-w-md text-muted">
            White-sand coves, cliff-top blowholes and reefs made for snorkelling, all a short scooter ride from your balcony.
          </p>
          <ul data-reveal className="flex flex-wrap gap-2">
            {islandHighlights.map((h) => (
              <li key={h} className="rounded-full border border-ink/12 bg-white px-4 py-1.5 text-[0.98rem]">
                {h}
              </li>
            ))}
          </ul>
          <PhotoTile
            photo={img.islandCoast}
            sizes="(min-width:1024px) 38vw, 100vw"
            caption="Lembongan coastline"
            parallax={0.1}
            className="aspect-[16/10] rounded-[28px] lg:mt-auto fit:aspect-auto fit:min-h-[160px] fit:flex-1"
          />
        </div>

        <div className="grid h-[clamp(460px,60vw,780px)] grid-cols-2 grid-rows-2 gap-3 lg:col-span-7 fit:h-full">
          <PhotoTile
            photo={img.devilsTear}
            sizes="(min-width:1024px) 30vw, 50vw"
            caption="Devil's Tear"
            parallax={0.12}
            className="row-span-2 blob-a"
            captionClassName="bottom-[8%] left-1/2 -translate-x-1/2 whitespace-nowrap"
            position="40% 50%"
          />
          <PhotoTile
            photo={img.agung}
            sizes="(min-width:1024px) 30vw, 50vw"
            caption="Mount Agung views"
            parallax={0.08}
            className="rounded-[28px] rounded-tr-[120px]"
          />
          <PhotoTile
            photo={img.sunset}
            sizes="(min-width:1024px) 30vw, 50vw"
            caption="Sunset, Jungutbatu"
            parallax={0.08}
            className="rounded-[28px]"
            position="50% 40%"
          />
        </div>
      </div>
    </section>
  );
}
