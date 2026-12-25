export function isWithinBudget(fareInr: number, maxBudgetInr: number | null): boolean {
  if (maxBudgetInr === null) return true;
  return fareInr <= maxBudgetInr;
}
