const GRAMS_PER_KM: Record<"bike" | "auto" | "cab" | "rail" | "flight", number> = {
  bike: 45,
  auto: 68,
  cab: 140,
  rail: 32,
  flight: 215,
};

export function estimateCo2Grams(mode: "bike" | "auto" | "cab" | "rail" | "flight", distanceKm: number, passengers = 1): number {
  const safePassengers = Math.max(1, passengers);
  const total = GRAMS_PER_KM[mode] * Math.max(0, distanceKm);
  return Math.round(total / (mode === "rail" || mode === "flight" ? 1 : safePassengers));
}
