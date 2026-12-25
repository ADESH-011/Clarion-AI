import assert from "node:assert/strict";
import test from "node:test";
import { renderInvoiceMarkdown } from "../lib/booking/invoiceFormatter";
test("renderInvoiceMarkdown includes quote ID and formatted currency", () => {
  const md = renderInvoiceMarkdown("q_123", "Tanmay", 24000);
  assert.ok(md.includes("Receipt q_123") && md.includes("₹240.00"));
});
