import assert from "node:assert/strict";
import test from "node:test";
import { BookingAuditTrail } from "../lib/booking/auditTrail";
test("BookingAuditTrail filters entries per quote ID", () => {
  const a = new BookingAuditTrail();
  a.append("q1", "QUOTED", 1); a.append("q2", "QUOTED", 2); a.append("q1", "CONFIRMED", 3);
  assert.equal(a.forQuote("q1").length, 2);
});
