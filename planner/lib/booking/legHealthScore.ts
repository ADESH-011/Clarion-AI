export function computeProviderReliability(confirmed: number, failed: number): number {
  const tot = confirmed + failed;
  return tot === 0 ? 1 : Number((confirmed / tot).toFixed(4));
}
