export interface TimelineStep { action: string; tsMs: number; }
export function sortTimelineChronological(steps: TimelineStep[]): TimelineStep[] {
  return [...steps].sort((a, b) => a.tsMs - b.tsMs);
}
