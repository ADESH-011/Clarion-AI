export function isQuoteExpired(expiresAtMs: number, nowMs = Date.now()): boolean {
  return nowMs >= expiresAtMs;
}
export function remainingQuoteSeconds(expiresAtMs: number, nowMs = Date.now()): number {
  return Math.max(0, Math.floor((expiresAtMs - nowMs) / 1000));
}
