import assert from "node:assert/strict";
import test from "node:test";
import { applyPromoDiscount } from "../lib/booking/voucherValidator";
test("applyPromoDiscount honors maximum cap", () => {
  assert.equal(applyPromoDiscount(50000, 0.2, 5000), 45000);
});
