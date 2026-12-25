export type AssistantIntent = "cheapest" | "fastest" | "accessibility" | "baggage" | "general";
export function classifyFollowUpIntent(question: string): AssistantIntent {
  const q = question.toLowerCase();
  if (/\b(cheap|cheapest|sasta|price|cost|fare|budget)\b/.test(q)) return "cheapest";
  if (/\b(fast|fastest|jaldi|quick|earliest|time)\b/.test(q)) return "fastest";
  if (/\b(wheelchair|step-free|elevator|elderly)\b/.test(q)) return "accessibility";
  if (/\b(bags?|luggage|suitcases?)\b/.test(q)) return "baggage";
  return "general";
}
