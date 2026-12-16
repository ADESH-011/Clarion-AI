import assert from "node:assert/strict";
import test from "node:test";
import { haversineKm, estimateRoadMinutes } from "../lib/corridors/distanceMatrix";

test("haversineKm measures non-zero distance between Delhi landmarks", () => {
  const km = haversineKm(28.6139, 77.2090, 28.5562, 77.1000);
  assert.ok(km > 10 && km < 18);
  assert.ok(estimateRoadMinutes(km, 30) >= 20);
});
