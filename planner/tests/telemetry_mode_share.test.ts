import assert from "node:assert/strict";
import test from "node:test";
import { computeModeShare } from "../lib/telemetry/modeShareStats";
test("computeModeShare counts occurrences accurately", () => {
  assert.deepEqual(computeModeShare(["cab", "cab", "rail"]), { cab: 2, rail: 1 });
});
