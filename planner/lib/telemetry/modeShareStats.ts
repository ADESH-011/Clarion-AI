export function computeModeShare(selections: string[]): Record<string, number> {
  const counts: Record<string, number> = {};
  for (const s of selections) counts[s] = (counts[s] || 0) + 1;
  return counts;
}
