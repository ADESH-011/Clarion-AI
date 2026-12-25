export function renderInvoiceMarkdown(quoteId: string, passenger: string, totalMinor: number): string {
  return `### Receipt ${quoteId}\n- Passenger: ${passenger}\n- Paid: ₹${(totalMinor / 100).toFixed(2)}`;
}
