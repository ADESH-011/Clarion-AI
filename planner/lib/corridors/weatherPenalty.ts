export function weatherExposurePenalty(mode: "bike" | "auto" | "cab" | "rail" | "flight", condition: "clear" | "rain" | "heatwave"): number {
  if (condition === "clear" || mode === "cab" || mode === "rail" || mode === "flight") return 0;
  if (mode === "bike") return condition === "rain" ? 0.8 : 0.6;
  return 0.35;
}
