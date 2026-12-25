import assert from "node:assert/strict";
import test from "node:test";
import { applyFollowUpPatch } from "../lib/assistant_nlp/followUpResolver";
test("applyFollowUpPatch updates priority or step-free immutably", () => {
  const next = applyFollowUpPatch({ priority: "best", stepFree: false }, "accessibility");
  assert.equal(next.stepFree, true);
  assert.equal(next.priority, "best");
});
