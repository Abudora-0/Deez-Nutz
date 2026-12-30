export type MemeType = "image" | "gif";

/** where a gallery item comes from */
export type MemeSource = "giphy" | "imgflip" | "memegen" | "reddit" | "seventv" | "noto";

/** the content category an item belongs to, used for the gallery tabs */
export type MemeKind = "templates" | "gifs" | "stickers" | "fresh";

export function memeKind(meme: Pick<Meme, "source" | "tags">): MemeKind {
  if (meme.tags.includes("sticker")) return "stickers";
  switch (meme.source) {
    case "imgflip":
    case "memegen":
      return "templates";
    case "reddit":
      return "fresh";
    default:
      return "gifs";
  }
}

export function isTemplate(meme: Pick<Meme, "source">): boolean {
  return meme.source === "imgflip" || meme.source === "memegen";
}

export interface MemePage {
  items: Meme[];
  hasMore: boolean;
}

/** real hosted media for every gallery item */
export interface MemeMedia {
  /** full size url, a gif for giphy, a jpg or png otherwise */
  url: string;
  /** smaller still preview url for grids, falls back to url */
  still?: string;
  width: number;
  height: number;
  /** imgflip caption box count, only present for templates */
  boxCount?: number;
  /** attribution shown in the UI */
  credit: string;
  creditUrl: string;
}

export interface Meme {
  id: string;
  slug: string;
  title: string;
  type: MemeType;
  tags: string[];
  blurb: string;
  source: MemeSource;
  media: MemeMedia;
}

/** kept as an alias so existing call sites keep reading cleanly */
export type HostedMeme = Meme;

export function isHosted(m: Meme): m is HostedMeme {
  return !!m.media;
}

/** a still image that can be run through the caption studio */
export function isCaptionable(m: Meme): boolean {
  return m.type === "image";
}

export type SortKey = "curated" | "az" | "za" | "spicy" | "fresh";
