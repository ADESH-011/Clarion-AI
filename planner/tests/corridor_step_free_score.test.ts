import assert from "node:assert/strict";
import test from "node:test";
import { scoreStepFreeAccess } from "../lib/corridors/stepFreeScore";

test("step-free score favors cabs and elevator-equipped rail stations", () => {
  assert.ok(scoreStepFreeAccess("cab", true) > scoreStepFreeAccess("bike", true));
  assert.ok(scoreStepFreeAccess("rail", true) > scoreStepFreeAccess("rail", false));
});
