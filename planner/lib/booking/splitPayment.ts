export function splitExpenseRatio(totalMinor: number, businessRatio: number): { businessMinor: number; personalMinor: number } {
  const clamped = Math.max(0, Math.min(1, businessRatio));
  const businessMinor = Math.round(totalMinor * clamped);
  return { businessMinor, personalMinor: totalMinor - businessMinor };
}
