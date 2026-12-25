import assert from "node:assert/strict";
import test from "node:test";
import { splitExpenseRatio } from "../lib/booking/splitPayment";
test("splitExpenseRatio preserves total minor sum cleanly", () => {
  assert.deepEqual(splitExpenseRatio(10000, 0.75), { businessMinor: 7500, personalMinor: 2500 });
});
