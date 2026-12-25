export function isLatencyAnomaly(baselineSamples: number[], currentMs: number, zCutoff = 2.5): boolean {
  if (baselineSamples.length < 2) return false;
  const mean = baselineSamples.reduce((a, b) => a + b, 0) / baselineSamples.length;
  const variance = baselineSamples.reduce((s, x) => s + (x - mean) ** 2, 0) / baselineSamples.length;
  const std = Math.sqrt(variance);
  return std === 0 ? currentMs > mean * 2 : (currentMs - mean) / std > zCutoff;
}
