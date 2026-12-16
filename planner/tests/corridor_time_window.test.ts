import assert from "node:assert/strict";
import test from "node:test";
import { fitsTimeWindow } from "../lib/corridors/timeWindowValidator";

test("timeWindowValidator enforces departure and arrival cutoffs", () => {
  assert.equal(fitsTimeWindow("arrive-by", 540, 565, 570), true);
  assert.equal(fitsTimeWindow("arrive-by", 540, 575, 570), false);
  assert.equal(fitsTimeWindow("depart-by", 550, 580, 540), true);
});
