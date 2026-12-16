import assert from "node:assert/strict";
import test from "node:test";
import { computeMissedConnection } from "../lib/corridors/delayImpact";

test("computeMissedConnection detects broken transfer buffer", () => {
  const res = computeMissedConnection(600, 18, 630, 15);
  assert.equal(res.missed, true);
  assert.equal(res.slackMinutes, 12);
});
