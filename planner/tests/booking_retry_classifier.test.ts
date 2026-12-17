import assert from "node:assert/strict";
import test from "node:test";
import { recoveryAction } from "../lib/booking/retryClassifier";
test("recoveryAction routes each failure mode deterministically", () => {
  assert.equal(recoveryAction("second_leg_fail"), "partial_refund");
  assert.equal(recoveryAction("provider_down"), "switch_provider");
});
