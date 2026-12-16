import assert from "node:assert/strict";
import test from "node:test";
import { vehicleSeatCapacity, supportsChildSeat } from "../lib/corridors/seatLayout";

test("seat limits and child seat constraints match safety rules", () => {
  assert.equal(vehicleSeatCapacity("bike"), 1);
  assert.equal(supportsChildSeat("cab"), true);
  assert.equal(supportsChildSeat("auto"), false);
});
