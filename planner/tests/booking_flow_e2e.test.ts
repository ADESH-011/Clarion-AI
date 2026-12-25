import assert from "node:assert/strict";
import test from "node:test";
import { isQuoteExpired, detectPriceDrift, canTransitionBooking, buildReceiptTotals, renderInvoiceMarkdown } from "../lib/booking/index";

test("booking confirmation pipeline validates lock, price, FSM, and receipt", () => {
  assert.equal(isQuoteExpired(9999999999999, 1000), false);
  assert.equal(detectPriceDrift(20000, 20000).drifted, false);
  assert.equal(canTransitionBooking("quoted", "confirming"), true);
  const receipt = buildReceiptTotals(20000);
  const md = renderInvoiceMarkdown("q_e2e", "Guest", receipt.totalMinor);
  assert.ok(md.includes("₹210.00"));
});
