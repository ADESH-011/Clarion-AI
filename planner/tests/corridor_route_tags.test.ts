import assert from "node:assert/strict";
import test from "node:test";
import { computeRouteBadges } from "../lib/corridors/routeTags";

test("computeRouteBadges attaches concise non-empty badges", () => {
  assert.deepEqual(computeRouteBadges({ transfers: 0, isCheapest: true, isFastest: false, stepFree: true }), ["Zero Transfer", "Best Value", "Step-Free"]);
});
