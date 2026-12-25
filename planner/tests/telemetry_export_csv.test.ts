import assert from "node:assert/strict";
import test from "node:test";
import { toTelemetryCsv } from "../lib/telemetry/exportCsv";
test("toTelemetryCsv emits header plus formatted lines", () => {
  const csv = toTelemetryCsv([{ metric: "p95", ms: 42 }]);
  assert.equal(csv, "metric,ms\np95,42");
});
