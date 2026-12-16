export function formatSpokenSynopsis(mode: string, fareInr: number, totalMinutes: number, transfers: number): string {
  const txText = transfers === 0 ? "direct trip" : `${transfers} transfer${transfers > 1 ? "s" : ""}`;
  return `${mode} option: ₹${fareInr}, ${totalMinutes} minutes, ${txText}.`;
}
