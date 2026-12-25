import assert from "node:assert/strict";
import test from "node:test";
import { localizedOptionLabel } from "../lib/assistant_nlp/localeFormatter";
test("localizedOptionLabel toggles English and Hinglish labels", () => {
  assert.equal(localizedOptionLabel("cheapest", "hi-latn"), "Sabse Sasta");
  assert.equal(localizedOptionLabel("fastest", "en"), "Quickest Route");
});
