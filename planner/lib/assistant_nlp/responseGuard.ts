export function verifyMentionedFare(answerText: string, validFaresInr: number[]): boolean {
  const matches = [...answerText.matchAll(/₹(\d+)/g)].map((m) => Number(m[1]));
  return matches.every((num) => validFaresInr.includes(num));
}
