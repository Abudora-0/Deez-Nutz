import "server-only";
import type { Meme, MemePage } from "@/lib/types";

/*
  Reddit content via meme-api.com, a free public proxy over an allowlist of meme
  subreddits (https://github.com/D3vd/Meme_Api). No registration, no key, no OAuth
  wall. It fails soft like every other source, so losing it costs nothing.

  Every item still credits and links back to its original Reddit thread.
*/

const PAGES = [
  ["memes", "dankmemes", "me_irl", "wholesomememes", "ProgrammerHumor"],
  ["historymemes", "PrequelMemes", "AdviceAnimals", "terriblefacebookmemes"],
  ["reactiongifs", "HighQualityGifs", "comics", "MemeEconomy"],
];
const IMAGE_RE = /\.(jpg|jpeg|png|webp|gif)$/i;
const REDDIT_FILE = /^https:\/\/i\.redd\.it\/([a-z0-9]+)\.(jpg|jpeg|png|webp|gif)$/i;
const REDDIT_SLUG = /^reddit-([a-z0-9]+)-([a-z0-9]+)-(jpg|jpeg|png|webp|gif)$/i;

interface ApiPost {
  postLink: string;
  subreddit: string;
  title: string;
  url: string;
  nsfw: boolean;
  spoiler: boolean;
  author: string;
  ups: number;
  preview?: string[];
}

function toMeme(p: ApiPost): Meme | null {
  if (p.nsfw || p.spoiler) return null;
  if (!IMAGE_RE.test(p.url.split("?")[0])) return null;

  const idMatch = p.postLink.match(/comments\/([a-z0-9]+)/i) ?? p.postLink.match(/redd\.it\/([a-z0-9]+)/i);
  const id = idMatch?.[1];
  if (!id) return null;

  // keep the file name in the slug so a shared link survives the post rolling off
  const file = p.url.match(REDDIT_FILE);
  const slug = file ? `reddit-${id}-${file[1]}-${file[2]}` : `reddit-${id}`;

  const title = p.title.trim();
  return {
    id: `reddit-${id}`,
    slug,
    title: title.length > 70 ? `${title.slice(0, 67)}...` : title,
    type: p.url.toLowerCase().endsWith(".gif") ? "gif" : "image",
    tags: ["fresh", "reddit", p.subreddit.toLowerCase()],
    blurb: `Top of r/${p.subreddit} right now, ${p.ups.toLocaleString("en-US")} upvotes.`,
    source: "reddit",
    media: {
      url: p.url,
      still: p.preview?.[p.preview.length - 1] ?? p.url,
      width: 640,
      height: 640,
      credit: `r/${p.subreddit}`,
      creditUrl: p.postLink,
    },
  };
}

async function fetchSubreddit(name: string): Promise<ApiPost[]> {
  try {
    const res = await fetch(`https://meme-api.com/gimme/${name}/50`, { next: { revalidate: 3600 } });
    if (!res.ok) return [];
    return ((await res.json()) as { memes?: ApiPost[] }).memes ?? [];
  } catch {
    return [];
  }
}

export async function getRedditMemes(page = 0): Promise<MemePage> {
  const subs = PAGES[page];
  if (!subs) return { items: [], hasMore: false };
  const posts = (await Promise.all(subs.map(fetchSubreddit))).flat();
  const seen = new Set<string>();
  return {
    items: posts
      .sort((a, b) => b.ups - a.ups)
      .map(toMeme)
      .filter((m): m is Meme => m !== null && !seen.has(m.id) && (seen.add(m.id), true)),
    hasMore: page + 1 < PAGES.length,
  };
}

export async function getRedditMeme(slug: string): Promise<Meme | null> {
  for (let page = 0; page < PAGES.length; page++) {
    const found = (await getRedditMemes(page)).items.find((m) => m.slug === slug);
    if (found) return found;
  }
  const match = slug.match(REDDIT_SLUG);
  if (!match) return null;
  const [, id, file, ext] = match;
  const url = `https://i.redd.it/${file}.${ext}`;
  return {
    id: `reddit-${id}`,
    slug,
    title: "Fresh from Reddit",
    type: ext.toLowerCase() === "gif" ? "gif" : "image",
    tags: ["fresh", "reddit"],
    blurb: "Shared from Reddit. Open the thread for the original post.",
    source: "reddit",
    media: { url, width: 640, height: 640, credit: "reddit", creditUrl: `https://redd.it/${id}` },
  };
}
