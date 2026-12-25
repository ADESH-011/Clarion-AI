import assert from "node:assert/strict";
import test from "node:test";
import { maskContactEmail } from "../lib/booking/passengerMasker";
test("maskContactEmail masks local part cleanly", () => {
  assert.equal(maskContactEmail("tanmay@example.com"), "ta***@example.com");
});
