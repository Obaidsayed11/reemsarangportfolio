# Reem Furquan Sarang — Teaching Portfolio

Next.js (App Router) + TypeScript + Tailwind CSS v4. One long, art-directed page whose sections mirror the
original Google Sites navigation (Home · Education Qualification · Internship · Professional Skills ·
Co-curricular Activities · Contact). *Certificates & Participation* is intentionally excluded.

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

Set `NEXT_PUBLIC_SITE_URL` (see `.env.example`) to the live domain before deploying — canonical URLs,
sitemap, robots and Open Graph all derive from it.

## Where things live

| What | File |
| --- | --- |
| **All text, images, nav labels** | `src/content/portfolio.ts` |
| Content types | `src/types/portfolio.ts` |
| SEO (title, description, URL, keywords) | `src/config/site.ts` |
| Design tokens (colours, fonts, motion) | `src/app/globals.css` (`@theme`) |
| Sections | `src/components/sections/*` |
| Header / mobile menu (only client component) | `src/components/layout/SiteHeader.tsx` |
| Sitemap · robots · manifest · icons · OG image | `src/app/` metadata files |

## Placeholders still to fill

Search for `PLACEHOLDER` in `src/content/portfolio.ts`. Currently:

- HSC and SSC institution names (`institution: null`)
- Practice-teaching placements (`placements: []`)
- Contact location (`location: null`)
- CV download (`cvUrl: null` — drop a PDF into `public/cv/` and set the path)

`null` values render a dashed "to be added" marker on the page, so nothing is ever invented.

## Images

Photos are in `public/images/` (resized to ≤1600 px; GPS stamp cropped out of `space-chart-exhibit.jpg`).
When replacing one, keep `width`/`height` in the content file in sync with the new file.

## Design system — "Linen & Cocoa"

Derived from the Pinterest reference: warm greige canvas (`paper #F4EEEA`, `linen #EAE2DD`, `stone`),
taupe/olive mid-tones and a deep `cocoa #523F38` accent. Typography pairs **Bodoni Moda** (high-contrast
display serif), **Jost** (geometric sans for labels and body) and **Pinyon Script** (sparing script accents).
Motion is CSS-only (scroll-driven reveals with graceful fallback) and disabled under `prefers-reduced-motion`.
