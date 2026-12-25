export function stepFreeUsagePct(totalSearches: number, stepFreeSearches: number): number {
  if (totalSearches <= 0) return 0;
  return Number(((stepFreeSearches / totalSearches) * 100).toFixed(1));
}
