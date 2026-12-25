import assert from "node:assert/strict";
import test from "node:test";
import { isLatencyAnomaly } from "../lib/telemetry/anomalyDetector";
test("isLatencyAnomaly flags extreme spikes cleanly", () => {
  assert.equal(isLatencyAnomaly([20, 22, 19, 21, 20], 90, 2.5), true);
  assert.equal(isLatencyAnomaly([20, 22, 19, 21, 20], 21, 2.5), false);
});
