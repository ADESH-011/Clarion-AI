import React from "react";
export const GroundedFareNotice: React.FC<{ verified: boolean }> = ({ verified }) => (
  <span className="text-[11px] text-emerald-300">{verified ? "Verified against live fares" : "Check quoted prices"}</span>
);
