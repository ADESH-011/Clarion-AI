export function isColdStartSlow(startupMs: number, budgetMs = 250): boolean {
  return startupMs > budgetMs;
}
