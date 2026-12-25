import assert from "node:assert/strict";
import test from "node:test";
import { scoreParseConfidence } from "../lib/assistant_nlp/confidenceScorer";
test("scoreParseConfidence scales smoothly within [0, 1]", () => {
  assert.equal(scoreParseConfidence(3, 3), 1);
  assert.equal(scoreParseConfidence(1, 4), 0.25);
});
