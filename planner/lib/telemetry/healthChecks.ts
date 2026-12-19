export function summarizeReadiness(checks: Record<string, boolean>): { ready: boolean; failing: string[] } {
  const failing = Object.entries(checks).filter(([, ok]) => !ok).map(([k]) => k);
  return { ready: failing.length === 0, failing };
}
