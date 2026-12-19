import assert from "node:assert/strict";
import test from "node:test";
import { QuotaTracker } from "../lib/telemetry/quotaBudget";
test("QuotaTracker prevents exceeding configured cap", () => {
  const q = new QuotaTracker(5);
  assert.equal(q.consume(4), true);
  assert.equal(q.consume(2), false);
  assert.equal(q.remaining(), 1);
});
