export function buildReceiptTotals(baseMinor: number, taxRate = 0.05): { baseMinor: number; taxMinor: number; totalMinor: number } {
  const taxMinor = Math.round(baseMinor * taxRate);
  return { baseMinor, taxMinor, totalMinor: baseMinor + taxMinor };
}
