import "server-only";
import type { Meme } from "@/lib/types";
import { slugify } from "@/lib/slug";

/*
  memegen.link is a free, open source template library with no key.
  It adds about two hundred blank templates on top of the imgflip top 100.
*/

interface MemegenTemplate {
  id: string;
  name: string;
  lines: number;
  blank: string;
}

function toMeme(t: MemegenTemplate): Meme {
  return {
    id: `memegen-${t.id}`,
    slug: `mg-${t.id}`,
    title: t.name,
    type: "image",
    tags: ["template", "memegen"],
    blurb: `The blank ${t.name} template. Add your own caption and download it.`,
    source: "memegen",
    media: {
      url: t.blank,
      still: `${t.blank}?width=400`,
      width: 600,
      height: 600,
      boxCount: Math.min(Math.max(t.lines, 1), 4),
      credit: "memegen.link",
      creditUrl: `https://api.memegen.link/templates/${t.id}`,
    },
  };
}

export async function getMemegenTemplates(): Promise<Meme[]> {
  try {
    const res = await fetch("https://api.memegen.link/templates/", {
      next: { revalidate: 86400 },
    });
    if (!res.ok) return [];
    const json = (await res.json()) as MemegenTemplate[];
    return json.map(toMeme);
  } catch {
    return [];
  }
}

/** memegen templates whose name is not already covered by the given list */
export function withoutDuplicates(memegen: Meme[], others: Meme[]): Meme[] {
  const names = new Set(others.map((m) => slugify(m.title)));
  return memegen.filter((m) => !names.has(slugify(m.title)));
}
