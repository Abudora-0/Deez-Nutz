# Development

## Scripts

| Command | Does |
| --- | --- |
| `npm run dev` | development server |
| `npm run build` | production build |
| `npm run start` | serve the production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript, no emit |
| `node scripts/shots.mjs` | regenerate the README screenshots (needs the production server running) |

## Project layout

```
app/
  page.tsx                hero, then the gallery in a Suspense boundary
  create/                 upload or pick a template, then caption it
  meme/[slug]/            item page with its own Open Graph image
  @modal/(.)meme/[slug]/  the same route shown as a modal over the grid
  favorites/  about/
  api/browse/             further pages of a source
  api/search/             search across the sources
  api/download/           allowlisted proxy that forces cross origin downloads
components/
  gallery/                hero, grid, toolbar, slideshow, featured strip
  meme/                   card, art, detail, download button, caption studio
  chrome/                 header, footer, scroll bar, ticker, toaster
  ui/                     select, switch, odometer, command palette, confetti
  providers/              shared app state
lib/
  gallery.ts              merges the sources, resolves a slug, runs search
  sources/                one server only fetcher per source, plus the word filter
  query.ts                tag and sort helpers, seeded shuffle
  download.ts             download, clipboard, share, markdown, zip
```

## Deployment

Vercel needs no configuration. Import the repository at vercel.com/new and, if you want the GIF tab and search, add `GIPHY_API_KEY` under Project Settings, Environment Variables.
