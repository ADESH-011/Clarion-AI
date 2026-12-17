import assert from "node:assert/strict";
import test from "node:test";
import { formatHoldCountdown } from "../lib/booking/holdTimer";
test("formatHoldCountdown pads minutes and seconds cleanly", () => {
  assert.equal(formatHoldCountdown(75), "01:15");
});
