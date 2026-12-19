import assert from "node:assert/strict";
import test from "node:test";
import { CacheTelemetry } from "../lib/telemetry/cacheHitRate";
test("CacheTelemetry aggregates hits vs misses", () => {
  const ct = new CacheTelemetry();
  ct.record(true); ct.record(true); ct.record(false);
  assert.ok(Math.abs(ct.hitRatio() - 0.6667) < 0.001);
});
