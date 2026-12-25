import assert from "node:assert/strict";
import test from "node:test";
import { allowRequestRate } from "../lib/telemetry/rateLimitPolicy";
test("allowRequestRate enforces per-minute request caps", () => {
  assert.equal(allowRequestRate(59, 60), true);
  assert.equal(allowRequestRate(60, 60), false);
});
