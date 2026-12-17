import assert from "node:assert/strict";
import test from "node:test";
import { computeQuoteTag } from "../lib/booking/quoteChecksum";
test("computeQuoteTag binds quote ID to confirmed total", () => {
  assert.equal(computeQuoteTag("q_1", 24000), "q_1:24000");
});
