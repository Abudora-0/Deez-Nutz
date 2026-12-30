# Deez Nutz

**English** | [اردو](README.ur.md) | [हिन्दी](README.hi.md) | [العربية](README.ar.md) | [Español](README.es.md)

<img src="docs/logo.svg" alt="Deez Nutz logo" width="620">

A meme, GIF and sticker library with a caption tool. No account, no watermarks.

**Live:** https://deez-nutzz.vercel.app

| Gallery | Search | Caption studio |
| --- | --- | --- |
| ![Gallery](docs/shot-gallery.webp) | ![Search](docs/shot-search.webp) | ![Caption studio](docs/shot-caption.webp) |

## What is in the library

All sources are free.

| Tab | Where it comes from | Key needed |
|---|---|---|
| Templates | Blank templates from imgflip and memegen.link | No |
| GIFs | Trending and searched GIFs from Giphy | Free Giphy key |
| Stickers | 7TV emotes, Google's Noto animated emoji and Giphy stickers | No (Giphy stickers need the key) |
| Fresh | Image posts from a fixed list of meme subreddits, through meme-api.com | No |

Every item is credited to its source. "Load more" keeps fetching further pages, and if one source is down the others still show. Items from user submitted sources are filtered with the sources' own flags and a word blocklist, which cannot catch everything.

## Features

- Search across the sources, scoped to the tab you are on
- Caption a template, any image on the site or your own upload. The captioning happens in your browser and nothing is uploaded
- Download as a file, copy the image, copy a link or markdown, or share
- Select several items and download them as a zip
- Keep favorites, saved on your device
- Fullscreen slideshow: arrows to move, space to auto play, `D` to download, `Esc` to close
- Press `K` for the command palette
- A daily featured pick, accent colours, keyboard support and reduced motion

## Built with

Next.js 16, React 19, TypeScript, Tailwind CSS 4, Motion, Radix UI and cmdk, hosted on Vercel.

## Run it locally

```bash
git clone https://github.com/Abudora-0/Deez-Nutz.git
cd Deez-Nutz
npm install
npm run dev
```

Open http://localhost:3000. The one optional variable goes in `.env.local`:

```
GIPHY_API_KEY=your_free_key_from_developers.giphy.com
```

Project layout and deployment are in [docs/DEVELOPMENT.md](docs/DEVELOPMENT.md).

## Content and copyright

The media belongs to its creators. This project does not host or claim ownership of it. If something here infringes your rights, open an issue and it will be handled quickly.

## Contributing and security

Read [CONTRIBUTING.md](CONTRIBUTING.md) and the [code of conduct](CODE_OF_CONDUCT.md) before opening a pull request. Report security problems privately, as described in [SECURITY.md](SECURITY.md).

## License

All rights reserved. The code is public so you can read it, but you may not copy, change, redistribute or sell it without written permission. See [LICENSE](LICENSE).
