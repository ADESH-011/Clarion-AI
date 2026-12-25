import React from "react";
export const CarbonBadge: React.FC<{ grams: number }> = ({ grams }) => (
  <span className="rounded bg-emerald-500/15 px-2 py-0.5 text-[11px] text-emerald-300">{grams}g CO2e</span>
);
