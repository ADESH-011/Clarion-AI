export type LegKind = "cab" | "auto" | "bike" | "rail" | "flight";

export function minTransferBufferMinutes(fromMode: LegKind, toMode: LegKind, stepFree = false): number {
  let base = 8;
  if (toMode === "flight") base = 45;
  else if (fromMode === "flight") base = 25;
  else if (fromMode === "rail" || toMode === "rail") base = 15;
  return stepFree ? base + 8 : base;
}

export function hasSafeTransferGap(arrivalMin: number, nextDepartureMin: number, requiredBuffer: number): boolean {
  return nextDepartureMin - arrivalMin >= requiredBuffer;
}
