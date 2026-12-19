export function withinAssetBudgetKb(sizeKb: number, budgetKb = 600): boolean {
  return sizeKb >= 0 && sizeKb <= budgetKb;
}
