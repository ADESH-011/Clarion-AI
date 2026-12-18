export function scoreParseConfidence(matchedSlots: number, totalExpected = 3): number {
  return Number(Math.min(1, Math.max(0, matchedSlots / totalExpected)).toFixed(2));
}
