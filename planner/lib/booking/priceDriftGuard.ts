export function detectPriceDrift(quotedMinor: number, latestMinor: number, toleranceMinor = 500): { drifted: boolean; deltaMinor: number } {
  const deltaMinor = latestMinor - quotedMinor;
  return { drifted: Math.abs(deltaMinor) > toleranceMinor, deltaMinor };
}
