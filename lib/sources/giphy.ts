import "server-only";
import type { Meme, MemePage } from "@/lib/types";

/*
  Giphy integration. Requires GIPHY_API_KEY. Every function degrades to an empty
  result when the key is missing so the rest of the site still runs.
*/

const KEY = process.env.GIPHY_API_KEY;
const RATING = "pg-13";
/** the free Giphy key refuses offsets past this */
const MAX_OFFSET = 4999;

export const giphyEnabled = Boolean(KEY);

export type GiphyType = "gifs" | "stickers";

interface GiphyImage {
  url: string;
  width: string;
  height: string;
}

interface GiphyGif {
  id: string;
  title: string;
  url: string;
  username?: string;
  images: {
    original: GiphyImage;
    downsized_medium?: GiphyImage;
    fixed_width?: GiphyImage;
    original_still?: GiphyImage;
  };
}

function toMeme(g: GiphyGif, type: GiphyType): Meme | null {
  const full = g.images.downsized_medium?.url ? g.images.downsized_medium : g.images.original;
  if (!full?.url) return null;
  const noun = type === "gifs" ? "gif" : "sticker";
  const title = (g.title || "").replace(/\s+(GIF|Sticker)\b.*$/i, "").trim() || `untitled ${noun}`;
  const slug = type === "gifs" ? `giphy-${g.id}` : `sticker-${g.id}`;
  return {
    id: slug,
    slug,
    title: title.length > 60 ? `${title.slice(0, 57)}...` : title,
    type: "gif",
    tags: type === "gifs" ? ["giphy", "gif"] : ["giphy", "sticker"],
    blurb: g.username ? `Straight from Giphy, by ${g.username}.` : "Straight from Giphy.",
    source: "giphy",
    media: {
      url: full.url,
      // stickers are transparent, the still frames lose that on some uploads
      still: type === "gifs" ? (g.images.original_still?.url ?? g.images.fixed_width?.url) : g.images.fixed_width?.url,
      width: Number(full.width) || 480,
      height: Number(full.height) || 480,
      credit: g.username ? `${g.username} via GIPHY` : "GIPHY",
      creditUrl: g.url || "https://giphy.com",
    },
  };
}

async function fetchList(type: GiphyType, path: string, params: URLSearchParams, page: number, limit: number): Promise<MemePage> {
  const empty = { items: [], hasMore: false };
  const offset = page * limit;
  if (!KEY || offset > MAX_OFFSET) return empty;
  params.set("api_key", KEY);
  params.set("limit", String(limit));
  params.set("offset", String(offset));
  params.set("rating", RATING);
  try {
    const res = await fetch(`https://api.giphy.com/v1/${type}/${path}?${params}`, { next: { revalidate: 3600 } });
    if (!res.ok) return empty;
    const json = (await res.json()) as { data?: GiphyGif[] };
    const raw = json.data ?? [];
    return {
      items: raw.map((g) => toMeme(g, type)).filter((m): m is Meme => m !== null),
      hasMore: raw.length === limit && offset + limit <= MAX_OFFSET,
    };
  } catch {
    return empty;
  }
}

export function getGiphyTrending(type: GiphyType, page = 0, limit = 50): Promise<MemePage> {
  return fetchList(type, "trending", new URLSearchParams(), page, limit);
}

export function searchGiphy(type: GiphyType, query: string, page = 0, limit = 40): Promise<MemePage> {
  return fetchList(type, "search", new URLSearchParams({ q: query, lang: "en" }), page, limit);
}

export async function getGiphyById(id: string, type: GiphyType): Promise<Meme | null> {
  if (!KEY || !/^[A-Za-z0-9]+$/.test(id)) return null;
  try {
    const res = await fetch(`https://api.giphy.com/v1/gifs/${id}?api_key=${KEY}`, { next: { revalidate: 3600 } });
    if (!res.ok) return null;
    const json = (await res.json()) as { data?: GiphyGif };
    return json.data ? toMeme(json.data, type) : null;
  } catch {
    return null;
  }
}
