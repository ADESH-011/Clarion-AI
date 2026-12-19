import assert from "node:assert/strict";
import test from "node:test";
import { redactLogLine } from "../lib/telemetry/logRedactor";
test("redactLogLine redacts auth headers and emails", () => {
  const clean = redactLogLine("Auth Bearer secret_123 for a@b.com");
  assert.ok(clean.includes("Bearer [REDACTED]") && clean.includes("[EMAIL]"));
});
