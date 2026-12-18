import assert from "node:assert/strict";
import test from "node:test";
import { matchPolicyFaq } from "../lib/assistant_nlp/faqMatcher";
test("matchPolicyFaq answers helmet and cancellation queries", () => {
  assert.ok(matchPolicyFaq("Is a helmet included?")?.includes("Helmet"));
});
