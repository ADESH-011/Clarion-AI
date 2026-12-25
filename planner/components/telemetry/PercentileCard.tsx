import React from "react";
export const PercentileCard: React.FC<{ p50: number; p95: number }> = ({ p50, p95 }) => (
  <div className="rounded border border-slate-700 bg-slate-900 p-2 text-xs text-slate-200">p50 {p50}ms / p95 {p95}ms</div>
);
