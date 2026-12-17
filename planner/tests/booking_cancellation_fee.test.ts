import assert from "node:assert/strict";
import test from "node:test";
import { computeCancellationRefund } from "../lib/booking/cancellationFee";
test("earlier cancellations retain larger refund percentage", () => {
  assert.equal(computeCancellationRefund(10000, 48).refundMinor, 9500);
  assert.equal(computeCancellationRefund(10000, 2).refundMinor, 4000);
});
