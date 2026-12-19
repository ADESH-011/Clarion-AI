import assert from "node:assert/strict";
import test from "node:test";
import { fnv1aHashHex } from "../lib/telemetry/payloadChecksum";
test("fnv1aHashHex produces deterministic 8-char hex", () => {
  assert.equal(fnv1aHashHex("clarion"), fnv1aHashHex("clarion"));
  assert.equal(fnv1aHashHex("clarion").length, 8);
});
