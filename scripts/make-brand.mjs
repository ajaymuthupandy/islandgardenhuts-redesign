// Cuts the palm/hut icon out of the original logo JPG, keys out the white
// background to transparency and writes the brand icon + app icons.
// Usage: node scripts/make-brand.mjs
import { mkdir } from "node:fs/promises";
import sharp from "sharp";

const SRC = "scripts/.cache/logo.jpg";
const ICON_BOX = { left: 380, top: 70, width: 520, height: 410 };

const { data, info } = await sharp(SRC)
  .extract(ICON_BOX)
  .ensureAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true });

// alpha = how far a pixel is from white; colour is un-blended from white
for (let i = 0; i < data.length; i += 4) {
  const [r, g, b] = [data[i], data[i + 1], data[i + 2]];
  const a = Math.min(1, (255 - Math.min(r, g, b)) / 150);
  if (a < 0.04) {
    data[i + 3] = 0;
    continue;
  }
  const un = (c) => Math.max(0, Math.min(255, Math.round((c - 255 * (1 - a)) / a)));
  data[i] = un(r);
  data[i + 1] = un(g);
  data[i + 2] = un(b);
  data[i + 3] = Math.round(a * 255);
}

await mkdir("public/brand", { recursive: true });
const icon = sharp(data, { raw: info }).trim();
const iconBuf = await icon.png().toBuffer();
await sharp(iconBuf).png({ compressionLevel: 9 }).toFile("public/brand/icon.png");

// app icons: icon centred on a charcoal tile
const tile = async (size, out) => {
  const inner = await sharp(iconBuf).resize(Math.round(size * 0.78), Math.round(size * 0.78), { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } }).toBuffer();
  await sharp({ create: { width: size, height: size, channels: 4, background: "#161616" } })
    .composite([{ input: inner, gravity: "center" }])
    .png()
    .toFile(out);
};
await tile(512, "src/app/icon.png");
await tile(180, "src/app/apple-icon.png");
console.log("brand assets written");
