import assert from "node:assert/strict";
import test from "node:test";
import { aggregateHourlyCounts } from "../lib/telemetry/corridorHeatmap";
test("aggregateHourlyCounts groups timestamps cleanly", () => {
  assert.deepEqual(aggregateHourlyCounts([9, 9, 18]), { 9: 2, 18: 1 });
});
