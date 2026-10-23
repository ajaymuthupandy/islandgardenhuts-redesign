// Downloads the original Island Garden Huts photos from the live site's CDN,
// normalises them (max 2400px, mozjpeg) and writes them to public/images.
// Usage: node scripts/fetch-assets.mjs
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const BASE = "https://img1.wsimg.com/isteam/ip/d78f6cbf-1803-41c7-82f9-2ad7916e5a00/";
const OUT = path.resolve("public/images");

// source filename (URL-encoded, as on the CDN) -> local slug
const PHOTOS = {
  "Pool%20by%20night.jpg": "pool-night",
  "228CFED9-111D-45EF-95DB-1E1BC47198F9.jpeg": "home-hero",
  "Agung%204.jpg": "agung",
  "Devils%20tear.jpg": "devils-tear",
  "Sunset%20Jungatbatu.jpg": "sunset-jungutbatu",
  "WhatsApp%20Image%202025-05-18%20at%2010.44.46_67f676c3.jpg": "shala-home",
  "WhatsApp%20Image%202024-01-02%20at%2012.46.48_edb8f5be.jpg": "wa-2024-a",
  "WhatsApp%20Image%202024-01-02%20at%2012.46.48_-fef0944.jpg": "wa-2024-b",
  "WhatsApp%20Image%202025-12-15%20at%2013.00.35_87e0599a.jpg": "wa-2025-dec",
  "080E3210-61BD-49F1-91A6-8A11372ED1FF.jpeg": "uuid-080e",
  "35044AFD-7638-4ADC-A14B-75B8690EED03.jpeg": "uuid-3504",
  "534C1730-CAAF-4579-8A00-4D299E44FAC0.jpeg": "uuid-534c",
  "C3FD13D9-F6EB-46E5-A0A7-133D4982D01E.jpeg": "uuid-c3fd",
  "47882.jpg": "photo-47882",
  "Ameliaand%20Mandala-fda9f86.jpg": "amelia-mandala",
  "Awesome%20foursome.jpg": "awesome-foursome",
  "Bar-pool-chillout.jpg": "bar-pool-chillout",
  "Bathroom%203-75f3418.jpg": "bathroom-3",
  "Bed%20honeymoon.jpg": "bed-honeymoon",
  "Blocks%20and%20pink%20frangipani.jpg": "blocks-frangipani",
  "Breakfast-bbe428b.jpg": "breakfast",
  "Chill%20out%20area%20with%20lights.jpg": "chillout-lights",
  "Circle%20in%20shala-1942703.jpg": "shala-circle",
  "Coffee%20%26%20juice%20on%20balcony.jpg": "coffee-balcony",
  "Daily%20drop%20in-781aa55.jpg": "daily-drop-in",
  "Entry-73df3a9.jpg": "entry",
  "Espresso%20Martini.jpg": "espresso-martini",
  "Expats.jpg": "expats",
  "Frangipani%20from%20shala.jpg": "frangipani-shala",
  "French%20in%20pool.jpg": "guests-pool",
  "German%20beer%20fest.jpg": "beer-fest",
  "Happy%20guests.jpg": "happy-guests",
  "Honeymoon.JPG": "honeymoon",
  "IMG-1041.JPG": "img-1041",
  "IMG-1042.JPG": "img-1042",
  "Ice%20Cold%20Beer%20Tap.jpg": "beer-tap",
  "International%20Yogis.JPG": "international-yogis",
  "Kim%20and%20Pina%20Coladas.jpg": "kim-pina-coladas",
  "Lawn-a2e1ab0.jpg": "lawn",
  "Magnificent%207_3.jpg": "magnificent-7-3",
  "Magnificent%207_4.jpg": "magnificent-7-4",
  "Pina%20Coladas.jpg": "pina-coladas",
  "Restaurant.jpg": "restaurant",
  "Retreat%20mandala.jpg": "retreat-mandala",
  "Retreat%20space%204.jpg": "retreat-space",
  "Room%202%20bathroom.jpg": "room-2-bathroom",
  "Room%20entrance.jpg": "room-entrance",
  "Shavasana2.jpg": "shavasana",
  "Strong%20and%20stable.jpg": "strong-stable",
  "View%20from%20balcony.jpg": "view-balcony",
  "Villa%202.jpg": "villa-2",
  "Villa%20entry.jpg": "villa-entry",
  "Villas%20and%20path.jpg": "villas-path",
  "Yoga%20Shala%20entry.jpeg": "shala-entry",
  "Yoga%20love.jpeg": "yoga-love",
  "inside%20room.jpg": "inside-room",
  "pool%20and%20flowers.jpg": "pool-flowers",
  "villa.jpg": "villa",
};

const LOGO = "Island%20garden%20huts%20and%20yoga%20shala%20logo.jpg";

async function get(url) {
  const res = await fetch(url, { headers: { "User-Agent": "Mozilla/5.0" } });
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  return Buffer.from(await res.arrayBuffer());
}

await mkdir(OUT, { recursive: true });
await mkdir(path.resolve("scripts/.cache"), { recursive: true });

const manifest = [];
for (const [src, slug] of Object.entries(PHOTOS)) {
  try {
    const buf = await get(BASE + src);
    const img = sharp(buf).rotate().resize({ width: 2400, height: 2400, fit: "inside", withoutEnlargement: true });
    const out = await img.jpeg({ quality: 84, mozjpeg: true }).toBuffer({ resolveWithObject: true });
    await writeFile(path.join(OUT, `${slug}.jpg`), out.data);
    manifest.push({ slug, width: out.info.width, height: out.info.height });
    console.log("ok ", slug, `${out.info.width}x${out.info.height}`);
  } catch (e) {
    console.warn("ERR", slug, e.message);
  }
}

await writeFile(path.resolve("scripts/.cache/logo.jpg"), await get(BASE + LOGO));
await writeFile(path.resolve("scripts/.cache/manifest.json"), JSON.stringify(manifest, null, 2));
console.log(`\n${manifest.length} photos written`);
