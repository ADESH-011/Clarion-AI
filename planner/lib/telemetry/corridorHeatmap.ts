export function aggregateHourlyCounts(hours: number[]): Record<number, number> {
  const hist: Record<number, number> = {};
  for (const h of hours) hist[h] = (hist[h] || 0) + 1;
  return hist;
}
