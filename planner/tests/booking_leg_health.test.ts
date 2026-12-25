import assert from "node:assert/strict";
import test from "node:test";
import { computeProviderReliability } from "../lib/booking/legHealthScore";
test("computeProviderReliability divides confirmed by total attempts", () => {
  assert.equal(computeProviderReliability(9, 1), 0.9);
});
