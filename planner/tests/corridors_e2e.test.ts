import assert from "node:assert/strict";
import test from "node:test";
import { paretoOptimalOptions, computeRouteBadges, weatherExposurePenalty, formatSpokenSynopsis } from "../lib/corridors/index";

test("corridor modules compose cleanly for multimodal route ranking", () => {
  const optimal = paretoOptimalOptions([
    { id: "cab", fareInr: 240, durationMin: 28 },
    { id: "auto", fareInr: 150, durationMin: 33 },
  ]);
  assert.equal(optimal.length, 2);
  assert.equal(weatherExposurePenalty("cab", "rain"), 0);
  const badges = computeRouteBadges({ transfers: 0, isCheapest: false, isFastest: true, stepFree: true });
  assert.ok(badges.includes("Fastest"));
  assert.ok(formatSpokenSynopsis("Cab", 240, 28, 0).includes("₹240"));
});
