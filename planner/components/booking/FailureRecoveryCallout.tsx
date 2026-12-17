import React from "react";
export const FailureRecoveryCallout: React.FC<{ action: string }> = ({ action }) => (
  <div className="rounded border border-rose-500/40 bg-rose-950/40 px-3 py-1.5 text-xs text-rose-200">Recommended action: {action}</div>
);
