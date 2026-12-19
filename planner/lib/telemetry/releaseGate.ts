export function evaluateReleaseGate(opts: { p95Ms: number; testsPassing: boolean; ready: boolean }): boolean {
  return opts.testsPassing && opts.ready && opts.p95Ms <= 800;
}
