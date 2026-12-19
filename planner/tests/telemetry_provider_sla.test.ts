import assert from "node:assert/strict";
import test from "node:test";
import { meetsSlaTarget } from "../lib/telemetry/providerSla";
test("meetsSlaTarget enforces 99.5% baseline", () => {
  assert.equal(meetsSlaTarget(0.998), true);
  assert.equal(meetsSlaTarget(0.98), false);
});
