import assert from "node:assert/strict";
import test from "node:test";
import { evaluateReleaseGate } from "../lib/telemetry/releaseGate";
test("evaluateReleaseGate enforces green tests, readiness, and p95 SLO", () => {
  assert.equal(evaluateReleaseGate({ p95Ms: 120, testsPassing: true, ready: true }), true);
  assert.equal(evaluateReleaseGate({ p95Ms: 950, testsPassing: true, ready: true }), false);
});
