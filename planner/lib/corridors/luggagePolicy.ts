export function isLuggageFit(mode: "bike" | "auto" | "cab" | "rail" | "flight", passengers: number, bags: number): boolean {
  if (mode === "bike") return passengers === 1 && bags <= 1;
  if (mode === "auto") return passengers <= 3 && bags <= 2;
  if (mode === "cab") return passengers <= 4 && bags <= 4;
  return passengers <= 12 && bags <= passengers * 2;
}

export function luggageSurchargeInr(mode: "bike" | "auto" | "cab" | "rail" | "flight", bags: number): number {
  if (mode === "cab" && bags > 2) return (bags - 2) * 30;
  return 0;
}
