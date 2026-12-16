export function computeMissedConnection(
  leg1ArrivalMin: number,
  leg1DelayMin: number,
  leg2DepartureMin: number,
  minBufferMin: number
): { missed: boolean; slackMinutes: number } {
  const slackMinutes = leg2DepartureMin - (leg1ArrivalMin + leg1DelayMin);
  return { missed: slackMinutes < minBufferMin, slackMinutes };
}
