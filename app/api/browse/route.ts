import type { NextRequest } from "next/server";
import { browseGallery, type BrowseKind } from "@/lib/gallery";

const KINDS: BrowseKind[] = ["all", "templates", "gifs", "stickers", "fresh"];

export async function GET(req: NextRequest) {
  const params = req.nextUrl.searchParams;
  const kind = KINDS.find((k) => k === params.get("kind")) ?? "all";
  const page = Math.min(Math.max(Math.trunc(Number(params.get("page"))) || 0, 0), 500);

  return Response.json(await browseGallery(kind, page), {
    headers: { "cache-control": "public, s-maxage=900, stale-while-revalidate=3600" },
  });
}
