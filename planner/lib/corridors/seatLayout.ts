export function vehicleSeatCapacity(mode: "bike" | "auto" | "cab"): number {
  return mode === "bike" ? 1 : mode === "auto" ? 3 : 4;
}

export function supportsChildSeat(mode: "bike" | "auto" | "cab"): boolean {
  return mode === "cab";
}
