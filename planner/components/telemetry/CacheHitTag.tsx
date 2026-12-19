import React from "react";
export const CacheHitTag: React.FC<{ pct: number }> = ({ pct }) => (
  <span className="rounded bg-slate-800 px-2 py-0.5 text-[11px] text-slate-300">Cache {pct}%</span>
);
