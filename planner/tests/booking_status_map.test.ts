import assert from "node:assert/strict";
import test from "node:test";
import { canTransitionBooking } from "../lib/booking/bookingStatusMap";
test("booking state machine blocks invalid jumps", () => {
  assert.equal(canTransitionBooking("quoted", "confirming"), true);
  assert.equal(canTransitionBooking("quoted", "confirmed"), false);
});
