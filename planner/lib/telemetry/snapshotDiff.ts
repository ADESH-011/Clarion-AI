export function hasLatencyRegression(baselineMs: number, currentMs: number, toleranceRatio = 0.15): boolean {
  if (baselineMs <= 0) return false;
  return (currentMs - baselineMs) / baselineMs > toleranceRatio;
}
