export function funnelConversionRate(searches: number, bookings: number): number {
  if (searches <= 0) return 0;
  return Number((bookings / searches).toFixed(4));
}
