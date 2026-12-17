export type BookingState = "quoted" | "confirming" | "confirmed" | "failed" | "refunded";
const ALLOWED: Record<BookingState, BookingState[]> = {
  quoted: ["confirming", "failed"],
  confirming: ["confirmed", "failed"],
  confirmed: ["refunded"],
  failed: [],
  refunded: [],
};
export function canTransitionBooking(from: BookingState, to: BookingState): boolean {
  return ALLOWED[from].includes(to);
}
