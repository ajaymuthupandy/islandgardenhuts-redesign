import Nav from "@/components/sections/Nav";
import NoticeBar from "@/components/sections/NoticeBar";
import Hero from "@/components/sections/Hero";
import Island from "@/components/sections/Island";
import Villas from "@/components/sections/Villas";
import Yoga from "@/components/sections/Yoga";
import PoolBar from "@/components/sections/PoolBar";
import Gallery from "@/components/sections/Gallery";
import Reviews from "@/components/sections/Reviews";
import Visit from "@/components/sections/Visit";
import Footer from "@/components/sections/Footer";
import SmoothScroll from "@/components/ui/SmoothScroll";
import Motion from "@/components/ui/Motion";
import WhatsAppFab from "@/components/ui/WhatsAppFab";
import { site } from "@/data/site";

// structured data so search engines can show the property as an accommodation result
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LodgingBusiness",
  name: site.name,
  description: `${site.tagline}. Seven garden villas, a poolside bar and an open-air yoga shala.`,
  url: site.url,
  image: `${site.url}/images/pool-night.jpg`,
  email: site.email,
  telephone: site.phones.map((p) => p.tel),
  address: {
    "@type": "PostalAddress",
    streetAddress: "Tamarind Road, Jungutbatu",
    addressLocality: "Nusa Lembongan",
    addressRegion: "Bali",
    postalCode: "80771",
    addressCountry: "ID",
  },
  geo: { "@type": "GeoCoordinates", latitude: site.geo.lat, longitude: site.geo.lng },
  aggregateRating: { "@type": "AggregateRating", ratingValue: site.google.rating, reviewCount: site.google.reviews, bestRating: "5" },
  amenityFeature: ["Swimming pool", "Poolside bar", "Yoga shala", "Air conditioning", "Breakfast"].map((name) => ({
    "@type": "LocationFeatureSpecification",
    name,
    value: true,
  })),
  // Instagram omitted until the handle is confirmed (see audit IGH-06)
  sameAs: [site.social.facebook, site.social.youtube],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <SmoothScroll />
      <Nav notice={<NoticeBar />} />
      {/* faded out/in by long nav jumps (see lib/scroll.ts) */}
      <div data-page>
        <main>
          <Hero />
          <Island />
          <Villas />
          <Yoga />
          <PoolBar />
          <Gallery />
          <Reviews />
          <Visit />
        </main>
        <Footer />
      </div>
      <WhatsAppFab />
      <Motion />
    </>
  );
}
