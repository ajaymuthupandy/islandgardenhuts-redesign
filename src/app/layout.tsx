import type { Metadata, Viewport } from "next";
import { Itim } from "next/font/google";
import { site } from "@/data/site";
import "./globals.css";

// Itim: the closest Google Font to the hand-brushed lettering in the original logo
const itim = Itim({
  variable: "--font-itim",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: `${site.name} | Nusa Lembongan, Bali`,
  description:
    "Seven garden villas, a poolside bar and an open-air yoga shala, 500 m from Mushroom Bay on Nusa Lembongan. Boutique resort & yoga retreat.",
  alternates: { canonical: "/" },
  openGraph: {
    title: site.name,
    description: site.tagline,
    images: [{ url: "/images/pool-night.jpg", width: 1600, height: 1200 }],
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#161616",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={itim.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
