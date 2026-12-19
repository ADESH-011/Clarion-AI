export function allowRequestRate(recentCount: number, maxPerMinute = 60): boolean {
  return recentCount < maxPerMinute;
}
