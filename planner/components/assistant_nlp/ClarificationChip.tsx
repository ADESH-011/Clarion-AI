import React from "react";
export const ClarificationChip: React.FC<{ text: string }> = ({ text }) => (
  <div className="rounded border border-slate-700 bg-slate-800/70 px-2.5 py-1 text-xs text-slate-200">{text}</div>
);
