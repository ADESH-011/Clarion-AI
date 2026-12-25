import assert from "node:assert/strict";
import test from "node:test";
import { remainingErrorBudgetPct } from "../lib/telemetry/errorBudget";
test("remainingErrorBudgetPct returns 50% at half allowed errors", () => {
  assert.equal(remainingErrorBudgetPct(0.0005, 0.001), 50);
});
