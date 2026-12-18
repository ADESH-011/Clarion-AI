import assert from "node:assert/strict";
import test from "node:test";
import { verifyMentionedFare } from "../lib/assistant_nlp/responseGuard";
test("verifyMentionedFare rejects hallucinated rupee figures", () => {
  assert.equal(verifyMentionedFare("Cab costs ₹240 and auto is ₹150.", [240, 150]), true);
  assert.equal(verifyMentionedFare("Cab costs ₹999.", [240, 150]), false);
});
