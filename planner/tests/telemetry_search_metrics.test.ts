import assert from "node:assert/strict";
import test from "node:test";
import { percentileMs } from "../lib/telemetry/searchMetrics";
test("percentileMs computes p50 and p95 cleanly", () => {
  assert.equal(percentileMs([10, 20, 30, 40, 200], 50), 30);
  assert.equal(percentileMs([10, 20, 30, 40, 200], 95), 200);
});
