export function extractNumericEntities(text: string): { passengerHint?: number; budgetHintInr?: number } {
  const pax = text.match(/(\d+)\s*(?:people|passengers|log|adults)/i);
  const budget = text.match(/(?:under|max|within|₹|rs\.?\s*)(\d+)/i);
  return {
    passengerHint: pax ? Number(pax[1]) : undefined,
    budgetHintInr: budget ? Number(budget[1]) : undefined,
  };
}
