export interface CandidateOption { id: string; fareInr: number; durationMin: number; }

export function paretoOptimalOptions(options: CandidateOption[]): CandidateOption[] {
  return options.filter((cand) =>
    !options.some((other) => other.id !== cand.id && other.fareInr <= cand.fareInr && other.durationMin <= cand.durationMin && (other.fareInr < cand.fareInr || other.durationMin < cand.durationMin))
  );
}
