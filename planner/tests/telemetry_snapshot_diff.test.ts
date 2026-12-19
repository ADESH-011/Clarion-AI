import assert from "node:assert/strict";
import test from "node:test";
import { hasLatencyRegression } from "../lib/telemetry/snapshotDiff";
test("hasLatencyRegression triggers above 15% slowdown", () => {
  assert.equal(hasLatencyRegression(100, 125, 0.15), true);
  assert.equal(hasLatencyRegression(100, 108, 0.15), false);
});
