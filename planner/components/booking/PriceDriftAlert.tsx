import React from "react";
export const PriceDriftAlert: React.FC<{ deltaInr: number }> = ({ deltaInr }) => (
  <div role="alert" className="rounded border border-amber-400/40 bg-amber-950/50 px-3 py-1.5 text-xs text-amber-200">Fare updated by ₹{deltaInr}</div>
);
