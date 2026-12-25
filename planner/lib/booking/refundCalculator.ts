export function allocatePartialRefund(legTotalsMinor: number[], failedIndex: number): number {
  return legTotalsMinor.filter((_, idx) => idx >= failedIndex).reduce((sum, x) => sum + x, 0);
}
