import assert from "node:assert/strict";
import test from "node:test";
import { stepFreeUsagePct } from "../lib/telemetry/a11yAuditTracker";
test("stepFreeUsagePct calculates exact percentage", () => {
  assert.equal(stepFreeUsagePct(40, 10), 25);
});
