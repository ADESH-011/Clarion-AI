export function buildMissingFieldPrompt(missing: string[]): string {
  if (missing.length === 0) return "";
  return `Please clarify: ${missing.join(", ")}.`;
}
