import type { NextRequest } from "next/server";
import { searchGallery, type SearchScope } from "@/lib/gallery";

const SCOPES: SearchScope[] = ["all", "templates", "gifs", "stickers"];

export async function GET(req: NextRequest) {
  const params = req.nextUrl.searchParams;
  const q = (params.get("q") ?? "").slice(0, 80);
  const scope = SCOPES.find((s) => s === params.get("kind")) ?? "all";
  const page = Math.min(Math.max(Math.trunc(Number(params.get("page"))) || 0, 0), 100);

  return Response.json(await searchGallery(q, scope, page), {
    headers: { "cache-control": "public, s-maxage=900, stale-while-revalidate=3600" },
  });
}
