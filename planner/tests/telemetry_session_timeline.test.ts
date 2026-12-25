import assert from "node:assert/strict";
import test from "node:test";
import { sortTimelineChronological } from "../lib/telemetry/sessionTimeline";
test("sortTimelineChronological orders events monotonically", () => {
  const sorted = sortTimelineChronological([{ action: "confirm", tsMs: 20 }, { action: "search", tsMs: 10 }]);
  assert.equal(sorted[0].action, "search");
});
