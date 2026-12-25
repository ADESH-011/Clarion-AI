import React from "react";
export const QuoteHoldCountdown: React.FC<{ label: string }> = ({ label }) => (
  <span className="rounded bg-amber-500/15 px-2 py-0.5 font-mono text-xs text-amber-200">Hold {label}</span>
);
