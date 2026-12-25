import assert from "node:assert/strict";
import test from "node:test";
import { normalizeHinglishTokens } from "../lib/assistant_nlp/hinglishNormalizer";
test("normalizeHinglishTokens translates common Hinglish keywords", () => {
  assert.equal(normalizeHinglishTokens("Sabse sasta aur jaldi"), "Sabse cheapest aur fastest");
});
