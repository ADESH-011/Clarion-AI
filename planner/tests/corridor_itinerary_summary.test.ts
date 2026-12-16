import assert from "node:assert/strict";
import test from "node:test";
import { formatSpokenSynopsis } from "../lib/corridors/itinerarySummary";

test("formatSpokenSynopsis formats readable multi-leg summary", () => {
  assert.equal(formatSpokenSynopsis("Cab", 240, 28, 0), "Cab option: ₹240, 28 minutes, direct trip.");
});
