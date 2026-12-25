import assert from "node:assert/strict";
import test from "node:test";
import { isColdStartSlow } from "../lib/telemetry/coldStartTimer";
test("isColdStartSlow detects sluggish worker boot", () => {
  assert.equal(isColdStartSlow(320, 250), true);
});
