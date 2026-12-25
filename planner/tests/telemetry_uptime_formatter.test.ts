import assert from "node:assert/strict";
import test from "node:test";
import { formatUptimeHours } from "../lib/telemetry/uptimeFormatter";
test("formatUptimeHours formats seconds to hours cleanly", () => {
  assert.equal(formatUptimeHours(5400), "1.5h");
});
