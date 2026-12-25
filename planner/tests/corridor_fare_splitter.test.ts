import assert from "node:assert/strict";
import test from "node:test";
import { splitMinorFare } from "../lib/corridors/fareSplitter";

test("splitMinorFare distributes remainders exactly", () => {
  const shares = splitMinorFare(100, 3);
  assert.deepEqual(shares, [34, 33, 33]);
  assert.equal(shares.reduce((a, b) => a + b, 0), 100);
});
