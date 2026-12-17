import assert from "node:assert/strict";
import test from "node:test";
import { detectPriceDrift } from "../lib/booking/priceDriftGuard";
test("priceDriftGuard catches jumps beyond tolerance", () => {
  assert.equal(detectPriceDrift(10000, 10800, 500).drifted, true);
  assert.equal(detectPriceDrift(10000, 10200, 500).drifted, false);
});
