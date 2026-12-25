import React from "react";
export const MaskedPassengerPill: React.FC<{ maskedEmail: string }> = ({ maskedEmail }) => (
  <span className="font-mono text-xs text-slate-400">{maskedEmail}</span>
);
