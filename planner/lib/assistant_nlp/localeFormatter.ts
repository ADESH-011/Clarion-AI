export function localizedOptionLabel(kind: "cheapest" | "fastest", locale: "en" | "hi-latn"): string {
  if (locale === "hi-latn") return kind === "cheapest" ? "Sabse Sasta" : "Sabse Tez";
  return kind === "cheapest" ? "Lowest Fare" : "Quickest Route";
}
