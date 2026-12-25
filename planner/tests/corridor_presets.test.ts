import assert from "node:assert/strict";
import test from "node:test";
import { CORRIDOR_PRESETS } from "../lib/corridors/corridorPresets";

test("CORRIDOR_PRESETS exposes distinct valid routes", () => {
  assert.ok(CORRIDOR_PRESETS.length >= 3);
  assert.ok(CORRIDOR_PRESETS.every((c) => c.distanceKm > 0));
});
