export function applyPromoDiscount(fareMinor: number, pct: number, maxCapMinor: number): number {
  const discount = Math.min(maxCapMinor, Math.round(fareMinor * pct));
  return Math.max(0, fareMinor - discount);
}
