export class IdempotencyCache<T> {
  private entries = new Map<string, T>();
  has(key: string): boolean { return this.entries.has(key); }
  get(key: string): T | undefined { return this.entries.get(key); }
  set(key: string, val: T): void { this.entries.set(key, val); }
}
