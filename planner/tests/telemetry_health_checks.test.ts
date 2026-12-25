import assert from "node:assert/strict";
import test from "node:test";
import { summarizeReadiness } from "../lib/telemetry/healthChecks";
test("summarizeReadiness isolates failing checks clearly", () => {
  const res = summarizeReadiness({ planner: true, providers: false });
  assert.equal(res.ready, false);
  assert.deepEqual(res.failing, ["providers"]);
});
