export function matchPolicyFaq(query: string): string | null {
  const q = query.toLowerCase();
  if (q.includes("helmet")) return "Helmet is provided on verified bike rides.";
  if (q.includes("cancel")) return "Free cancellation window applies within 5 minutes of dispatch.";
  return null;
}
