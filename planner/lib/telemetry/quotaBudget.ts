export class QuotaTracker {
  private used = 0;
  private cap: number;
  constructor(cap: number) { this.cap = cap; }
  consume(units = 1): boolean {
    if (this.used + units > this.cap) return false;
    this.used += units;
    return true;
  }
  remaining(): number { return Math.max(0, this.cap - this.used); }
}
