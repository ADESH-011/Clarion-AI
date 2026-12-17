export function computeQuoteTag(quoteId: string, totalMinor: number): string {
  return `${quoteId}:${totalMinor}`;
}
