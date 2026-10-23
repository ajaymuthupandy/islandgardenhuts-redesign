export const site = {
  name: "Island Garden Huts & Yoga Shala",
  tagline: "Boutique resort & yoga retreat on Nusa Lembongan",
  url: "https://islandgardenhuts.com",
  bookingUrl: "https://book-directonline.com/properties/islandgardenhuts&yogashaladirect",
  yogaPackagesUrl:
    "https://bookretreats.com/r/6-day-yoga-and-snorkeling-holiday-in-lembongan-island-indonesia",
  whatsapp: "https://wa.me/61450067272",
  email: "islandgardenhuts@gmail.com",
  phones: [
    { label: "Australia", display: "+61 450 067 272", tel: "+61450067272" },
    { label: "Indonesia", display: "+62 823 4067 7213", tel: "+6282340677213" },
  ],
  address: "Tamarind Road, Jungutbatu, Nusa Lembongan, Bali 80771",
  // coordinates (not the place name) so Google shows a clean pin without its white info card
  mapEmbed: "https://maps.google.com/maps?q=-8.6848091,115.4370455&z=16&output=embed",
  directions:
    "https://www.google.com/maps/dir/?api=1&destination=Island+Garden+Huts+%26+Yoga+Shala,+Jungutbatu,+Nusa+Lembongan",
  // from the Google Business listing shown in the map embed (Oct 2026)
  google: {
    rating: "4.9",
    reviews: 131,
    url: "https://www.google.com/maps/search/?api=1&query=Island+Garden+Huts+%26+Yoga+Shala+Nusa+Lembongan",
  },
  geo: { lat: -8.6848091, lng: 115.4370455 },
  receptionHours: "07:00 – 19:00",
  barHours: "07:00 – 21:00",
  social: {
    instagram: "https://www.instagram.com/island_garden-huts",
    facebook: "https://www.facebook.com/526101230889717",
    youtube: "https://www.youtube.com/@islandgardenhutsandyoga",
  },
  // yoga program pause notice from the live site; hidden automatically after this date
  yogaResumes: { label: "25 October", until: "2026-10-25T23:59:59+08:00" },
} as const;

export const nav = [
  { href: "#island", label: "Island" },
  { href: "#villas", label: "Villas" },
  { href: "#yoga", label: "Yoga" },
  { href: "#pool-bar", label: "Pool & Bar" },
  { href: "#visit", label: "Visit" },
] as const;

export const facts = [
  { value: "7", label: "garden villas" },
  { value: "500 m", label: "to Mushroom Bay" },
  { value: "daily", label: "open-air yoga" },
  { value: "30 min", label: "boat from Sanur" },
] as const;

export const villaFeatures = [
  "King bed with netting",
  "Air-conditioned",
  "Open-air bathroom",
  "Private balcony",
  "Breakfast included",
  "Daily housekeeping",
] as const;

export const islandHighlights = [
  "Devil's Tear",
  "Mushroom Bay",
  "Snorkel & fishing tours",
  "Scooter hire",
  "Island transfers",
] as const;

export const yogaClasses = [
  { time: "8:00 – 9:00 am", style: "Vinyasa / Hatha" },
  { time: "4:00 – 5:30 pm", style: "Yin / Restorative" },
] as const;

export const yogaPackages = [
  {
    days: "4",
    name: "Yoga Holiday",
    items: ["Garden villa", "Daily yoga", "Breakfast", "Transfers", "Massage", "Snorkel trip"],
  },
  {
    days: "6",
    name: "Yoga & Snorkel Holiday",
    items: ["Garden villa", "Daily yoga", "Breakfast", "Transfers", "Massage", "Snorkel trip"],
  },
] as const;

export const barMenu = [
  {
    group: "Cocktails",
    items: [
      { name: "Papa's Poolside Pina Colada", note: "Malibu, pineapple, coconut cream" },
      { name: "Espresso Martini", note: "The sunset specialty" },
      { name: "Hadley's Margarita", note: "Tequila, Cointreau, lime" },
      { name: "Bloody Mary", note: "Vodka, tomato, a dash of Tabasco" },
    ],
  },
  {
    group: "Beer & juice",
    items: [
      { name: "Craft on tap", note: "Kurra Kurra · Island Brewing Co." },
      { name: "Bottles", note: "Bintang · Radler · Crystal" },
      { name: "Trizna's Mixed Juice", note: "Watermelon, dragonfruit, mango, banana" },
      { name: "Fruit Smoothie", note: "Banana, mango or pineapple" },
    ],
  },
] as const;

export const reviews = [
  { quote: "Excellent value for money and the best bed in Bali!", name: "Ellen", from: "Australia" },
  { quote: "The setting is lovely, green and calm.", name: "Lisa", from: "France" },
] as const;

export const route = [
  { step: "Sanur Port", detail: "Fast boat to Lembongan, about 30 minutes" },
  { step: "Mushroom Bay", detail: "We meet you off the boat and carry your bags" },
  { step: "Tamarind Road", detail: "Welcome drink, cool towel, you're on island time" },
] as const;
