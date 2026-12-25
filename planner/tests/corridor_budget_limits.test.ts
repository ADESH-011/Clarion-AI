import assert from "node:assert/strict";
import test from "node:test";
import { isWithinBudget } from "../lib/corridors/budgetLimits";

test("isWithinBudget allows unconstrained null budgets and filters caps", () => {
  assert.equal(isWithinBudget(500, null), true);
  assert.equal(isWithinBudget(500, 400), false);
});
