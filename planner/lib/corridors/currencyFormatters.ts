export function formatMinorCurrency(minor: number, currency: "INR" | "USD" = "INR"): string {
  const major = (minor / 100).toFixed(2);
  return currency === "USD" ? `$${major}` : `₹${major}`;
}

export function minorToWholeInr(paise: number): number {
  return Math.round(paise / 100);
}
