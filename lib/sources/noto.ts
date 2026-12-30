import "server-only";
import type { Meme, MemePage } from "@/lib/types";

/*
  Google's Noto Animated Emoji: a few hundred animated stickers, CC BY 4.0,
  served from Google Fonts with no key.
*/

const INDEX = "https://googlefonts.github.io/noto-emoji-animation/data/api.json";
const CDN = "https://fonts.gstatic.com/s/e/notoemoji/latest";
const PAGE_SIZE = 60;

interface Icon {
  codepoint: string;
  popularity: number;
  tags: string[];
}

function toMeme(icon: Icon): Meme {
  const words = icon.tags.map((t) => t.replace(/:/g, "").replace(/-/g, " "));
  return {
    id: `noto-${icon.codepoint}`,
    slug: `noto-${icon.codepoint}`,
    title: words[0] ?? "emoji",
    type: "gif",
    tags: ["sticker", "emoji"],
    blurb: "Animated emoji sticker from Google's Noto set, CC BY 4.0.",
    source: "noto",
    media: {
      url: `${CDN}/${icon.codepoint}/512.gif`,
      still: `${CDN}/${icon.codepoint}/512.png`,
      width: 512,
      height: 512,
      credit: "Noto Emoji by Google (CC BY 4.0)",
      creditUrl: "https://googlefonts.github.io/noto-emoji-animation/",
    },
  };
}

async function loadIcons(): Promise<Icon[]> {
  try {
    const res = await fetch(INDEX, { next: { revalidate: 86400 } });
    if (!res.ok) return [];
    const json = (await res.json()) as { icons: Icon[] };
    return [...json.icons].sort((a, b) => b.popularity - a.popularity);
  } catch {
    return [];
  }
}

/** page starts at 0, the optional query matches the emoji's short names */
export async function getNotoStickers(page = 0, query = ""): Promise<MemePage> {
  const q = query.trim().toLowerCase().replace(/\s+/g, "-");
  const icons = (await loadIcons()).filter((i) => !q || i.tags.some((t) => t.includes(q)));
  const start = page * PAGE_SIZE;
  return {
    items: icons.slice(start, start + PAGE_SIZE).map(toMeme),
    hasMore: icons.length > start + PAGE_SIZE,
  };
}

export async function getNotoById(codepoint: string): Promise<Meme | null> {
  const icon = (await loadIcons()).find((i) => i.codepoint === codepoint);
  return icon ? toMeme(icon) : null;
}
