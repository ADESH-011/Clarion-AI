import assert from "node:assert/strict";
import test from "node:test";
import { withinAssetBudgetKb } from "../lib/telemetry/bundleBudget";
test("withinAssetBudgetKb checks gzip size limits", () => {
  assert.equal(withinAssetBudgetKb(556, 600), true);
  assert.equal(withinAssetBudgetKb(720, 600), false);
});
