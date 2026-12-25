export function splitMinorFare(totalMinor: number, groupSize: number): number[] {
  if (groupSize <= 0) throw new RangeError("Group size must be >= 1");
  const base = Math.floor(totalMinor / groupSize);
  const rem = totalMinor % groupSize;
  return Array.from({ length: groupSize }, (_, i) => (i < rem ? base + 1 : base));
}
