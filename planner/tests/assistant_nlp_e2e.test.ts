import assert from "node:assert/strict";
import test from "node:test";
import { normalizeHinglishTokens, classifyFollowUpIntent, applyFollowUpPatch, verifyMentionedFare } from "../lib/assistant_nlp/index";

test("bilingual Hinglish pipeline resolves cheapest follow-up safely", () => {
  const norm = normalizeHinglishTokens("Sabse sasta option dikhao");
  const intent = classifyFollowUpIntent(norm);
  const patched = applyFollowUpPatch({ priority: "best", stepFree: false }, intent);
  assert.equal(patched.priority, "cheapest");
  assert.equal(verifyMentionedFare("Auto is ₹150.", [150, 240]), true);
});
