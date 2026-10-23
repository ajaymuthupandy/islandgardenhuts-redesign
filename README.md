# Island Garden Huts & Yoga Shala

Single-page Next.js redesign of [islandgardenhuts.com](https://islandgardenhuts.com).

## Run

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

## Where things live

| What | Where |
| --- | --- |
| All copy, links, phone numbers, menu, schedule | `src/data/site.ts` |
| Photo list + alt text | `src/data/images.ts` (files in `public/images/`) |
| Sections (one file each) | `src/components/sections/` |
| Colours, spacing, type scale | `src/app/globals.css` (`@theme`) |
| Scroll animations | `src/components/ui/Motion.tsx` (`data-reveal`, `data-parallax`, `data-clip`, `data-scale`) |

The yoga-break notice bar hides itself after `site.yogaResumes.until`.

## Asset scripts

- `node scripts/fetch-assets.mjs` re-downloads the original photos from the live site CDN.
- `node scripts/make-brand.mjs` cuts the palm/hut icon out of the original logo and builds the app icons.
- `node scripts/optimize-assets.mjs` recompresses `public/` (photos ≤1600px, q78) — run after adding photos.
- `node scripts/font-match.mjs` renders candidate fonts against the logo lettering (Itim was the closest match; needs `npm i -D playwright` first).

## Deployment

- Repo: https://github.com/ajaymuthupandy/islandgardenhuts-redesign (branch `main`)
- Vercel project: `islandgardenhuts-redesign` (team `ajaymuthupandy`), connected to this repo — every push to `main` deploys to production.
- Images are served through Next.js image optimization (WebP, 5 widths, 31-day cache; see `next.config.ts`), and `.vercelignore` keeps `audit/` and `scripts/` out of the upload.
