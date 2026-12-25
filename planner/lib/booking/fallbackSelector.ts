export function pickFallbackMode(unavailable: string[], priority: Array<"cab" | "auto" | "bike" | "rail" | "flight">): string | null {
  return priority.find((m) => !unavailable.includes(m)) ?? null;
}
