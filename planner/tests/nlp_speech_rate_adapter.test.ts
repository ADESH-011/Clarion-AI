import assert from "node:assert/strict";
import test from "node:test";
import { splitForSpeechPlayback } from "../lib/assistant_nlp/speechRateAdapter";
test("splitForSpeechPlayback isolates short spoken sentences", () => {
  assert.deepEqual(splitForSpeechPlayback("Cab takes 28 min. Fare is ₹240."), ["Cab takes 28 min.", "Fare is ₹240."]);
});
