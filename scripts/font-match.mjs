// Renders the logo wordmark in candidate Google Fonts beside the real logo
// lettering so the closest match can be picked by eye.
// Usage: node scripts/font-match.mjs <out.png>
import { readFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import { chromium } from "playwright";

const out = process.argv[2] ?? "scripts/.cache/font-match.png";
const FONTS = [
  "Gochi Hand", "Patrick Hand", "Itim", "Mali", "Delius", "Grandstander", "Kalam",
  "Short Stack", "Andika", "Chilanka", "Gaegu", "Neucha", "Sriracha", "Caveat Brush",
  "Sniglet", "Coming Soon", "Mansalva", "Gamja Flower",
];

// crop the lettering out of the logo for side-by-side comparison
const logo = await readFile(path.resolve("scripts/.cache/logo.jpg"));
const crop = await sharp(logo).extract({ left: 40, top: 520, width: 1220, height: 120 }).png().toBuffer();
const logoSrc = `data:image/png;base64,${crop.toString("base64")}`;

const family = FONTS.map((f) => `family=${f.replace(/ /g, "+")}`).join("&");
const rows = FONTS.map(
  (f) => `<div class="row"><span class="tag">${f}</span><p style="font-family:'${f}'">island garden huts</p></div>`
).join("");

const html = `<!doctype html><html><head>
<link href="https://fonts.googleapis.com/css2?${family}&display=block" rel="stylesheet">
<style>
body{margin:0;padding:16px;background:#fff;width:1300px}
.row{display:flex;align-items:center;gap:12px;border-bottom:1px solid #eee}
.tag{width:150px;font:13px Arial;color:#666;flex:none}
p{margin:0;font-size:78px;letter-spacing:.32em;line-height:1.25;
  background:linear-gradient(180deg,#5B2C83,#3F6DB3 55%,#22B8D6);-webkit-background-clip:text;color:transparent}
img{width:1100px}
</style></head><body>
<div class="row"><span class="tag"><b>LOGO</b></span><img src="${logoSrc}"></div>${rows}
</body></html>`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1300, height: 800 } });
await page.setContent(html, { waitUntil: "networkidle" });
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: out, fullPage: true });
await browser.close();
console.log("wrote", out);
