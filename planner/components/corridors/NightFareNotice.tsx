import React from "react";
export const NightFareNotice: React.FC<{ active: boolean }> = ({ active }) => active ? (
  <span className="rounded bg-indigo-500/20 px-2 py-0.5 text-[11px] text-indigo-200">Night Tariff Active</span>
) : null;
