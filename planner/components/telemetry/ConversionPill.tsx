import React from "react";
export const ConversionPill: React.FC<{ ratePct: string }> = ({ ratePct }) => (
  <span className="text-xs font-medium text-cyan-300">Conversion {ratePct}</span>
);
