import assert from "node:assert/strict";
import test from "node:test";
import { estimateSurgeMultiplier, applySurgeFare } from "../lib/corridors/surgeMultiplier";

test("peak + rain increases multiplier transparently", () => {
  const m = estimateSurgeMultiplier(9, true);
  assert.equal(m, 1.45);
  assert.equal(applySurgeFare(200, m), 290);
});
