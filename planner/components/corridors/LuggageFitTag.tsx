import React from "react";
export const LuggageFitTag: React.FC<{ fits: boolean }> = ({ fits }) => (
  <span className="text-[11px] font-medium text-slate-200">{fits ? "Luggage Fits" : "Oversized Baggage"}</span>
);
