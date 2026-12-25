import assert from "node:assert/strict";
import test from "node:test";
import { weatherExposurePenalty } from "../lib/corridors/weatherPenalty";

test("weather penalty penalizes bikes in rain but spares enclosed cabs", () => {
  assert.ok(weatherExposurePenalty("bike", "rain") > weatherExposurePenalty("auto", "rain"));
  assert.equal(weatherExposurePenalty("cab", "rain"), 0);
});
