export type FailureMode = "none" | "second_leg_fail" | "timeout" | "provider_down";
export function recoveryAction(mode: FailureMode): "commit" | "partial_refund" | "retry_later" | "switch_provider" {
  if (mode === "none") return "commit";
  if (mode === "second_leg_fail") return "partial_refund";
  if (mode === "timeout") return "retry_later";
  return "switch_provider";
}
