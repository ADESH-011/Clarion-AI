export interface AuditEntry { quoteId: string; event: string; timestampMs: number; }
export class BookingAuditTrail {
  private log: AuditEntry[] = [];
  append(quoteId: string, event: string, timestampMs = Date.now()): void { this.log.push({ quoteId, event, timestampMs }); }
  forQuote(quoteId: string): AuditEntry[] { return this.log.filter((e) => e.quoteId === quoteId); }
}
