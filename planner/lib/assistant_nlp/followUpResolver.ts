export interface MinimalTrip { priority: "best" | "cheapest" | "fastest"; stepFree: boolean; }
export function applyFollowUpPatch(base: MinimalTrip, intent: "cheapest" | "fastest" | "accessibility" | "baggage" | "general"): MinimalTrip {
  if (intent === "cheapest") return { ...base, priority: "cheapest" };
  if (intent === "fastest") return { ...base, priority: "fastest" };
  if (intent === "accessibility") return { ...base, stepFree: true };
  return { ...base };
}
