import "server-only";
import type { Meme, MemeKind, MemePage } from "./types";
import { getGiphyById, getGiphyTrending, searchGiphy, giphyEnabled } from "./sources/giphy";
import { getImgflipTemplate, getImgflipTemplates } from "./sources/imgflip";
import { getMemegenTemplates, withoutDuplicates } from "./sources/memegen";
import { get7tvById, get7tvEmotes } from "./sources/seventv";
import { getNotoById, getNotoStickers } from "./sources/noto";
import { getRedditMeme, getRedditMemes } from "./sources/reddit";

export type BrowseKind = "all" | MemeKind;
export type SearchScope = "all" | Exclude<MemeKind, "fresh">;

export interface GalleryData {
  items: Meme[];
  counts: Record<MemeKind, number>;
  hasGiphy: boolean;
}

/** take one from each list in turn so no single source front loads the grid */
function interleave(lists: Meme[][]): Meme[] {
  const out: Meme[] = [];
  const max = Math.max(0, ...lists.map((l) => l.length));
  for (let i = 0; i < max; i++) {
    for (const list of lists) if (list[i]) out.push(list[i]);
  }
  return out;
}

function merge(pages: MemePage[]): MemePage {
  return {
    items: interleave(pages.map((p) => p.items)),
    hasMore: pages.some((p) => p.hasMore),
  };
}

async function getTemplates(): Promise<Meme[]> {
  const [imgflip, memegen] = await Promise.all([getImgflipTemplates(100), getMemegenTemplates()]);
  return [...imgflip, ...withoutDuplicates(memegen, imgflip)];
}

async function getStickers(page: number): Promise<MemePage> {
  return merge(
    await Promise.all([get7tvEmotes(page), getNotoStickers(page), getGiphyTrending("stickers", page, 25)]),
  );
}

/** one page of a single kind. page 0 is what the server renders on first load */
export async function browseGallery(kind: BrowseKind, page: number): Promise<MemePage> {
  switch (kind) {
    case "templates":
      return { items: page === 0 ? await getTemplates() : [], hasMore: false };
    case "gifs":
      return getGiphyTrending("gifs", page);
    case "stickers":
      return getStickers(page);
    case "fresh":
      return getRedditMemes(page);
    case "all":
      return merge(
        await Promise.all((["templates", "fresh", "gifs", "stickers"] as const).map((k) => browseGallery(k, page))),
      );
  }
}

/**
 * The first screen of the merged gallery. Every source fails soft, so the page
 * always renders.
 */
export async function loadGallery(): Promise<GalleryData> {
  const [templates, fresh, gifs, stickers] = await Promise.all(
    (["templates", "fresh", "gifs", "stickers"] as const).map((k) => browseGallery(k, 0)),
  );

  return {
    items: interleave([templates.items, fresh.items, gifs.items, stickers.items]),
    counts: {
      templates: templates.items.length,
      fresh: fresh.items.length,
      gifs: gifs.items.length,
      stickers: stickers.items.length,
    },
    hasGiphy: giphyEnabled,
  };
}

async function searchTemplates(query: string, page: number): Promise<MemePage> {
  if (page > 0) return { items: [], hasMore: false };
  const q = query.toLowerCase();
  const all = await getTemplates();
  return { items: all.filter((m) => m.title.toLowerCase().includes(q)), hasMore: false };
}

/** live typed search across the searchable sources */
export async function searchGallery(query: string, scope: SearchScope, page = 0): Promise<MemePage> {
  const q = query.trim();
  if (q.length < 2) return { items: [], hasMore: false };

  const jobs: Promise<MemePage>[] = [];
  if (scope === "all" || scope === "templates") jobs.push(searchTemplates(q, page));
  if (scope === "all" || scope === "gifs") jobs.push(searchGiphy("gifs", q, page));
  if (scope === "all" || scope === "stickers") {
    jobs.push(searchGiphy("stickers", q, page, 25), get7tvEmotes(page, q), getNotoStickers(page, q));
  }
  return merge(await Promise.all(jobs));
}

/** resolve a single meme by slug across every source */
export async function resolveMeme(slug: string): Promise<Meme | null> {
  const rest = slug.slice(slug.indexOf("-") + 1);
  if (slug.startsWith("giphy-")) return getGiphyById(rest, "gifs");
  if (slug.startsWith("sticker-")) return getGiphyById(rest, "stickers");
  if (slug.startsWith("template-")) return getImgflipTemplate(slug);
  if (slug.startsWith("mg-")) return (await getMemegenTemplates()).find((m) => m.slug === slug) ?? null;
  if (slug.startsWith("7tv-")) return get7tvById(rest);
  if (slug.startsWith("noto-")) return getNotoById(rest);
  if (slug.startsWith("reddit-")) return getRedditMeme(slug);
  return null;
}
