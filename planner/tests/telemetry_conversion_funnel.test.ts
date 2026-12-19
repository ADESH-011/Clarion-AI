import assert from "node:assert/strict";
import test from "node:test";
import { funnelConversionRate } from "../lib/telemetry/conversionFunnel";
test("funnelConversionRate computes clean ratio", () => {
  assert.equal(funnelConversionRate(200, 50), 0.25);
});
