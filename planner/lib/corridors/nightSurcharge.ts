export function isLateNightHour(hour24: number): boolean {
  return hour24 >= 23 || hour24 < 5;
}

export function applyNightSurcharge(fareInr: number, hour24: number): number {
  return isLateNightHour(hour24) ? Math.round(fareInr * 1.25) : fareInr;
}
