import assert from "node:assert/strict";
import test from "node:test";
import { formatMinorCurrency, minorToWholeInr } from "../lib/corridors/currencyFormatters";

test("minor currency formatting converts paise accurately", () => {
  assert.equal(formatMinorCurrency(24050, "INR"), "₹240.50");
  assert.equal(minorToWholeInr(24050), 241);
});
