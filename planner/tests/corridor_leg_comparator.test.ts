import assert from "node:assert/strict";
import test from "node:test";
import { paretoOptimalOptions } from "../lib/corridors/legComparator";

test("paretoOptimalOptions eliminates strictly dominated choices", () => {
  const kept = paretoOptimalOptions([
    { id: "fast", fareInr: 240, durationMin: 20 },
    { id: "cheap", fareInr: 100, durationMin: 35 },
    { id: "dominated", fareInr: 250, durationMin: 40 },
  ]);
  assert.deepEqual(kept.map((o) => o.id), ["fast", "cheap"]);
});
