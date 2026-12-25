import assert from "node:assert/strict";
import test from "node:test";
import { IdempotencyCache } from "../lib/booking/idempotencyStore";
test("IdempotencyCache deduplicates repeat confirm tokens", () => {
  const cache = new IdempotencyCache<string>();
  cache.set("key-1", "conf-99");
  assert.equal(cache.has("key-1"), true);
  assert.equal(cache.get("key-1"), "conf-99");
});
