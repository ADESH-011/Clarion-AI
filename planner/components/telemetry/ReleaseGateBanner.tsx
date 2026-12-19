import React from "react";
export const ReleaseGateBanner: React.FC<{ passed: boolean }> = ({ passed }) => (
  <div className="rounded border border-slate-700 px-3 py-1 text-xs text-slate-200">Release Gate: {passed ? "PASS" : "BLOCKED"}</div>
);
