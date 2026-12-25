export function computeRouteBadges(opts: { transfers: number; isCheapest: boolean; isFastest: boolean; stepFree: boolean }): string[] {
  const tags: string[] = [];
  if (opts.transfers === 0) tags.push("Zero Transfer");
  if (opts.isCheapest) tags.push("Best Value");
  if (opts.isFastest) tags.push("Fastest");
  if (opts.stepFree) tags.push("Step-Free");
  return tags;
}
