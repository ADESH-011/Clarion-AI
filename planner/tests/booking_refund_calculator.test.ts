import assert from "node:assert/strict";
import test from "node:test";
import { allocatePartialRefund } from "../lib/booking/refundCalculator";
test("allocatePartialRefund sums failed leg and dependent legs", () => {
  assert.equal(allocatePartialRefund([5000, 12000, 4000], 1), 16000);
});
