import React from "react";
export const TransferBufferNote: React.FC<{ minutes: number; stepFree: boolean }> = ({ minutes, stepFree }) => (
  <div className="text-xs text-slate-300">Allow {minutes} min connection{stepFree ? " (step-free buffer)" : ""}</div>
);
