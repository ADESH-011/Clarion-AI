export function remainingErrorBudgetPct(errorRate: number, maxAllowedErrorRate = 0.001): number {
  if (errorRate >= maxAllowedErrorRate) return 0;
  return Number((((maxAllowedErrorRate - errorRate) / maxAllowedErrorRate) * 100).toFixed(2));
}
