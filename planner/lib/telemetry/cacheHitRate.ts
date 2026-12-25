export class CacheTelemetry {
  hits = 0; misses = 0;
  record(hit: boolean): void { if (hit) this.hits++; else this.misses++; }
  hitRatio(): number { const t = this.hits + this.misses; return t === 0 ? 0 : Number((this.hits / t).toFixed(4)); }
}
