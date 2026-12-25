import assert from "node:assert/strict";
import test from "node:test";
import { isQuoteExpired, remainingQuoteSeconds } from "../lib/booking/quoteLock";
test("quote lock detects expiry and remaining countdown", () => {
  assert.equal(isQuoteExpired(1000, 1200), true);
  assert.equal(remainingQuoteSeconds(15000, 10000), 5);
});
