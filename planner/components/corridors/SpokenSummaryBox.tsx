import React from "react";
export const SpokenSummaryBox: React.FC<{ summary: string }> = ({ summary }) => (
  <p aria-live="polite" className="rounded border border-slate-700 bg-slate-900/50 px-3 py-1.5 text-xs text-slate-200">{summary}</p>
);
