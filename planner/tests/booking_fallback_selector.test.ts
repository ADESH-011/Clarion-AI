import assert from "node:assert/strict";
import test from "node:test";
import { pickFallbackMode } from "../lib/booking/fallbackSelector";
test("pickFallbackMode selects next healthy mode in preference order", () => {
  assert.equal(pickFallbackMode(["bike"], ["bike", "auto", "cab"]), "auto");
});
