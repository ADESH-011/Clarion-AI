import assert from "node:assert/strict";
import test from "node:test";
import { estimateDispatchWaitMins } from "../lib/corridors/waitTimeEstimator";

test("low supply doubles expected pickup wait time", () => {
  assert.equal(estimateDispatchWaitMins("cab", "high"), 5);
  assert.equal(estimateDispatchWaitMins("cab", "low"), 10);
});
