import assert from "node:assert/strict";
import test from "node:test";
import { buildMissingFieldPrompt } from "../lib/assistant_nlp/clarificationPrompts";
test("buildMissingFieldPrompt joins missing inputs cleanly", () => {
  assert.equal(buildMissingFieldPrompt(["destination", "departure time"]), "Please clarify: destination, departure time.");
});
