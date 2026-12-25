const HINGLISH_MAP: Record<string, string> = {
  sasta: "cheapest",
  jaldi: "fastest",
  baje: "oclock",
  log: "passengers",
  bag: "bags",
};
export function normalizeHinglishTokens(text: string): string {
  return text
    .split(/\s+/)
    .map((tok) => HINGLISH_MAP[tok.toLowerCase()] || tok)
    .join(" ");
}
