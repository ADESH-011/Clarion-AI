import assert from "node:assert/strict";
import test from "node:test";
import { extractNumericEntities } from "../lib/assistant_nlp/entityHighlighter";
test("extractNumericEntities parses passenger counts and INR budgets", () => {
  assert.deepEqual(extractNumericEntities("3 people under ₹500"), { passengerHint: 3, budgetHintInr: 500 });
});
