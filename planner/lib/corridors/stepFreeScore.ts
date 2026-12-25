export function scoreStepFreeAccess(mode: "bike" | "auto" | "cab" | "rail" | "flight", elevatorAvailable: boolean): number {
  if (mode === "bike") return 0.1;
  if (mode === "auto") return 0.45;
  if (mode === "cab") return 0.92;
  return elevatorAvailable ? 0.95 : 0.4;
}
