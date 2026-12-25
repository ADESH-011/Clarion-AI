export function estimateSurgeMultiplier(hour24: number, isRainy = false): number {
  const isPeak = (hour24 >= 8 && hour24 <= 10) || (hour24 >= 17 && hour24 <= 20);
  let mult = isPeak ? 1.25 : 1.0;
  if (isRainy) mult += 0.2;
  return Number(mult.toFixed(2));
}

export function applySurgeFare(baseInr: number, mult: number): number {
  return Math.round(baseInr * mult);
}
