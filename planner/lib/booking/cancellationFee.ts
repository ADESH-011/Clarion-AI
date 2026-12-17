export function computeCancellationRefund(totalMinor: number, hoursBeforeDeparture: number): { refundMinor: number; feeMinor: number } {
  const feeRate = hoursBeforeDeparture >= 24 ? 0.05 : hoursBeforeDeparture >= 4 ? 0.25 : 0.6;
  const feeMinor = Math.round(totalMinor * feeRate);
  return { refundMinor: totalMinor - feeMinor, feeMinor };
}
