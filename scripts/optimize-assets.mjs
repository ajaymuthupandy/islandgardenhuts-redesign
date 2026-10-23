// Shrinks everything in public/ so deployments stay small.
// Photos: longest edge ≤ 1600px (never upscaled), progressive mozjpeg q78, metadata stripped.
// next/image still serves AVIF/WebP to browsers; these files are only the sources.
// Usage: node scripts/optimize-assets.mjs
import { readdir, readFile, writeFile, stat } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const MAX = 1600; // largest any photo is shown (hero source is 1600px)
const dir = path.resolve("public/images");
let before = 0;
let after = 0;

for (const f of (await readdir(dir)).filter((f) => f.endsWith(".jpg"))) {
  const file = path.join(dir, f);
  const input = await readFile(file);
  const out = await sharp(input)
    .rotate()
    .resize({ width: MAX, height: MAX, fit: "inside", withoutEnlargement: true })
    .jpeg({ quality: 78, mozjpeg: true, progressive: true })
    .toBuffer();
  before += input.length;
  // only keep the re-encode if it actually saves space
  const keep = out.length < input.length ? out : input;
  if (keep === out) await writeFile(file, out);
  after += keep.length;
}

// brand icon is never shown above 64px; 160px covers 2.5x screens
const icon = path.resolve("public/brand/icon.png");
const iconBefore = (await stat(icon)).size;
const iconOut = await sharp(await readFile(icon)).resize({ width: 160 }).png({ palette: true, quality: 90, compressionLevel: 9 }).toBuffer();
await writeFile(icon, iconOut);

const mb = (n) => (n / 1024 / 1024).toFixed(2) + " MB";
console.log(`photos: ${mb(before)} -> ${mb(after)}`);
console.log(`icon:   ${(iconBefore / 1024).toFixed(0)} KB -> ${(iconOut.length / 1024).toFixed(0)} KB`);
