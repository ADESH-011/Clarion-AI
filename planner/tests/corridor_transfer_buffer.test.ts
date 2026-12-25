import assert from "node:assert/strict";
import test from "node:test";
import { minTransferBufferMinutes, hasSafeTransferGap } from "../lib/corridors/transferBuffer";

test("transfer buffers increase for flight and step-free legs", () => {
  assert.equal(minTransferBufferMinutes("cab", "flight", false), 45);
  assert.equal(minTransferBufferMinutes("cab", "rail", true), 23);
  assert.equal(hasSafeTransferGap(500, 530, 25), true);
  assert.equal(hasSafeTransferGap(500, 510, 25), false);
});
