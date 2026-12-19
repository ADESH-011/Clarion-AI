import assert from "node:assert/strict";
import test from "node:test";
import { percentileMs, isLatencyAnomaly, redactLogLine, summarizeReadiness, evaluateReleaseGate } from "../lib/telemetry/index";

test("release telemetry checks pass cohesively across pipeline stages", () => {
  const p95 = percentileMs([40, 55, 60, 80, 110], 95);
  assert.equal(isLatencyAnomaly([45, 50, 48, 52], p95, 4.0), true);
  assert.ok(!redactLogLine("Bearer tok123").includes("tok123"));
  const status = summarizeReadiness({ planner: true, database: true });
  assert.equal(evaluateReleaseGate({ p95Ms: p95, testsPassing: true, ready: status.ready }), true);
});
