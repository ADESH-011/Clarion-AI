import assert from "node:assert/strict";
import test from "node:test";
import { isLuggageFit, luggageSurchargeInr } from "../lib/corridors/luggagePolicy";

test("luggage fit rejects overloaded bike and charges extra cab bags", () => {
  assert.equal(isLuggageFit("bike", 1, 2), false);
  assert.equal(isLuggageFit("cab", 2, 3), true);
  assert.equal(luggageSurchargeInr("cab", 4), 60);
});
