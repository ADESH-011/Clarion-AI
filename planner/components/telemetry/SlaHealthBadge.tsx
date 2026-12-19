import React from "react";
export const SlaHealthBadge: React.FC<{ ok: boolean }> = ({ ok }) => (
  <span className="rounded bg-emerald-500/20 px-2 py-0.5 text-[11px] text-emerald-300">{ok ? "SLO Met" : "SLO At Risk"}</span>
);
