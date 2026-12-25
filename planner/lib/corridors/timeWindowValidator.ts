export function fitsTimeWindow(
  mode: "depart-by" | "arrive-by",
  departureMin: number,
  arrivalMin: number,
  limitMin: number
): boolean {
  return mode === "depart-by" ? departureMin >= limitMin : arrivalMin <= limitMin;
}
