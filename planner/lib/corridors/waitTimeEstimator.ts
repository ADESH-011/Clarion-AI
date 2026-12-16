export function estimateDispatchWaitMins(mode: "bike" | "auto" | "cab" | "rail" | "flight", supplyLevel: "high" | "medium" | "low"): number {
  const base = mode === "bike" ? 2 : mode === "auto" ? 3 : mode === "cab" ? 5 : 15;
  const mult = supplyLevel === "low" ? 2 : supplyLevel === "medium" ? 1.4 : 1;
  return Math.round(base * mult);
}
