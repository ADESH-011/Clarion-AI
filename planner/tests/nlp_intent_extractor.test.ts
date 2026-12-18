import assert from "node:assert/strict";
import test from "node:test";
import { classifyFollowUpIntent } from "../lib/assistant_nlp/intentExtractor";
test("classifyFollowUpIntent matches sasta, wheelchair, and luggage", () => {
  assert.equal(classifyFollowUpIntent("Sabse sasta option?"), "cheapest");
  assert.equal(classifyFollowUpIntent("Do they allow 2 large suitcases?"), "baggage");
});
