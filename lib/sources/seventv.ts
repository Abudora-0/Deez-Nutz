import "server-only";
import type { Meme, MemePage } from "@/lib/types";
import { isClean } from "./safety";

/*
  7TV hosts well over a million community emotes (the Pepe, Wojak and catJAM
  school of stickers) behind a free GraphQL API with no key.
*/

const API = "https://7tv.io/v3/gql";
const CDN = "https://cdn.7tv.app/emote";
const PAGE_SIZE = 60;

interface Emote {
  id: string;
  name: string;
  animated: boolean;
  listed: boolean;
  flags: number;
  tags: string[];
  owner?: { username?: string } | null;
  host: { files: { name: string; width: number; height: number }[] };
}

const FIELDS = "id name animated listed flags tags owner { username } host { files(formats:[WEBP]) { name width height } }";

function toMeme(e: Emote): Meme | null {
  // flags mark sexual, epileptic and edgy content
  if (!e.listed || e.flags !== 0 || !isClean(e.name, ...e.tags)) return null;
  const big = e.host.files.find((f) => f.name === "4x.webp");
  if (!big) return null;
  const owner = e.owner?.username;
  return {
    id: `7tv-${e.id}`,
    slug: `7tv-${e.id}`,
    title: e.name,
    type: e.animated ? "gif" : "image",
    tags: ["sticker", "emote"],
    blurb: owner ? `A 7TV emote uploaded by ${owner}.` : "A community emote from 7TV.",
    source: "seventv",
    media: {
      url: `${CDN}/${e.id}/4x.${e.animated ? "gif" : "webp"}`,
      still: `${CDN}/${e.id}/${e.animated ? "2x_static" : "4x"}.webp`,
      width: big.width,
      height: big.height,
      credit: "7TV",
      creditUrl: `https://7tv.app/emotes/${e.id}`,
    },
  };
}

async function gql<T>(query: string, variables: Record<string, unknown>): Promise<T | null> {
  try {
    // GET so Next can cache it
    const url = `${API}?query=${encodeURIComponent(query)}&variables=${encodeURIComponent(JSON.stringify(variables))}`;
    let res = await fetch(url, { next: { revalidate: 3600 } });
    if (!res.ok) {
      res = await fetch(API, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ query, variables }),
        next: { revalidate: 3600 },
      });
    }
    if (!res.ok) return null;
    return ((await res.json()) as { data?: T }).data ?? null;
  } catch {
    return null;
  }
}

/** top emotes, or a name and tag search when a query is given. page starts at 0 */
export async function get7tvEmotes(page = 0, query = ""): Promise<MemePage> {
  const data = await gql<{ emotes: { items: Emote[] } }>(
    `query($q:String!,$p:Int,$l:Int){ emotes(query:$q, page:$p, limit:$l, filter:{category:TOP}) { items { ${FIELDS} } } }`,
    { q: query, p: page + 1, l: PAGE_SIZE },
  );
  const raw = data?.emotes.items ?? [];
  return {
    items: raw.map(toMeme).filter((m): m is Meme => m !== null),
    hasMore: raw.length === PAGE_SIZE,
  };
}

export async function get7tvById(id: string): Promise<Meme | null> {
  if (!/^[0-9A-Za-z]{20,32}$/.test(id)) return null;
  const data = await gql<{ emote: Emote | null }>(`query($id:ObjectID!){ emote(id:$id) { ${FIELDS} } }`, { id });
  return data?.emote ? toMeme(data.emote) : null;
}
