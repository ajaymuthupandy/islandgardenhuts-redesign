export type Photo = { src: string; alt: string; w: number; h: number };

const p = (slug: string, alt: string, w: number, h: number): Photo => ({
  src: `/images/${slug}.jpg`,
  alt,
  w,
  h,
});

export const img = {
  poolNight: p("pool-night", "The pool glowing violet at dusk beneath frangipani branches", 1600, 1200),
  poolFlowers: p("pool-flowers", "Pool edged with tropical plants and frangipani", 1200, 1600),
  poolReflection: p("pool-reflection", "Thatched bar reflected in the still pool", 1200, 1390),
  barPoolChillout: p("bar-pool-chillout", "Pool, rattan day-beds and the thatched bar on a sunny day", 1600, 1200),
  kimPinaColadas: p("kim-pina-coladas", "Two tiki-glass pina coladas served by the pool", 1200, 1600),
  pinaColadaCheers: p("pina-colada-cheers", "Two pina coladas raised in a toast", 1347, 1432),
  espressoMartini: p("espresso-martini", "Espresso martini on the bar", 1200, 1600),
  beerTap: p("beer-tap", "Chalkboard sign: ice cold beer on tap, happy hour", 1200, 1600),
  beerFest: p("beer-fest", "Guests raising beers at the bar", 1600, 1200),

  insideRoom: p("inside-room", "Villa interior with timber walls and a netted bed", 1200, 1600),
  villaBed: p("villa-bed", "King-size bed draped in soft netting", 1200, 1600),
  bedHoneymoon: p("bed-honeymoon", "Bed dressed with towel swans and flower petals", 1200, 1600),
  room2Bathroom: p("room-2-bathroom", "Green-walled open-air bathroom with tropical plants", 1200, 1600),
  villasPath: p("villas-path", "Garden path past the timber villas", 1116, 836),
  viewBalcony: p("view-balcony", "Lawn and palms from a villa balcony", 962, 1280),
  coffeeBalcony: p("coffee-balcony", "Coffee and fresh juice on the balcony", 1200, 1600),
  lawn: p("lawn", "Wide green lawn shaded by frangipani trees", 1600, 1200),
  breakfast: p("breakfast", "Guests sharing breakfast at a long table", 1600, 1274),

  shalaCircle: p("shala-circle", "Yoga shala set with mats and bolsters in a circle", 1532, 1600),
  shalaEntry: p("shala-entry", "Yoga shala surrounded by bougainvillea", 1440, 1080),
  retreatSpace: p("retreat-space", "Shala with mats and props ready for class", 1600, 1200),
  retreatMandala: p("retreat-mandala", "Teacher meditating behind a flower mandala", 1200, 1600),
  awesomeFoursome: p("awesome-foursome", "Four students in triangle pose", 1600, 1600),
  internationalYogis: p("international-yogis", "International yogis smiling in the shala", 1600, 892),
  blocksFrangipani: p("blocks-frangipani", "Cork block and pink frangipani on a mat", 1200, 1600),

  islandCoast: p("island-coast", "Turquoise waves crashing on Lembongan cliffs", 1142, 756),
  devilsTear: p("devils-tear", "Spray exploding at Devil's Tear", 1200, 1600),
  sunset: p("sunset-jungutbatu", "Golden sunset over boats at Jungutbatu", 1200, 1600),
  agung: p("agung-view", "Mount Agung across the strait from Lembongan", 1170, 1424),

  happyGuests: p("happy-guests", "Guests celebrating Christmas by the pool", 1200, 1600),
  guestsPool: p("guests-pool", "Guests relaxing in the pool", 900, 1600),
  expats: p("expats", "Friends gathered at the bar", 1095, 1600),
} as const;
