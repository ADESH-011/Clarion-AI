import assert from "node:assert/strict";
import test from "node:test";
import { estimateCo2Grams } from "../lib/corridors/carbonFootprint";

test("shared cab reduces per-passenger footprint vs solo ride", () => {
  assert.ok(estimateCo2Grams("cab", 10, 2) < estimateCo2Grams("cab", 10, 1));
  assert.ok(estimateCo2Grams("rail", 50, 1) < estimateCo2Grams("flight", 50, 1));
});
