export function meetsSlaTarget(uptimeRatio: number, target = 0.995): boolean {
  return uptimeRatio >= target;
}
