import assert from "node:assert/strict";
import test from "node:test";
import { buildReceiptTotals } from "../lib/booking/receiptGenerator";
test("buildReceiptTotals computes 5% GST in integer paise", () => {
  assert.deepEqual(buildReceiptTotals(20000), { baseMinor: 20000, taxMinor: 1000, totalMinor: 21000 });
});
