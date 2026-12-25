import React from "react";
export const ErrorBudgetBar: React.FC<{ remainingPct: number }> = ({ remainingPct }) => (
  <div className="text-xs text-slate-300">Error budget left: {remainingPct}%</div>
);
