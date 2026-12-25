import assert from "node:assert/strict";
import test from "node:test";
import { isLateNightHour, applyNightSurcharge } from "../lib/corridors/nightSurcharge";

test("night surcharge triggers cleanly between 23:00 and 04:59", () => {
  assert.equal(isLateNightHour(23), true);
  assert.equal(isLateNightHour(10), false);
  assert.equal(applyNightSurcharge(200, 2), 250);
});
