/* community uploads are public and unreviewed, so drop the obvious adult ones */
const BLOCKED =
  /sex|segs|porn|nsfw|horny|lewd|boob|booba|tits|titty|nude|naked|hentai|penis|dick|cock|pussy|cum|anal|ass(es)?\b|thicc|hump|breast|onlyfans|rape|nig|fag|kys|suicide|nazi|hitler/i;

export function isClean(...words: string[]): boolean {
  return !words.some((w) => BLOCKED.test(w));
}
