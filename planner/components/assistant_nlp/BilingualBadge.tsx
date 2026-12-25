import React from "react";
export const BilingualBadge: React.FC<{ locale: "en" | "hi-latn" }> = ({ locale }) => (
  <span className="rounded bg-cyan-500/15 px-2 py-0.5 text-[10px] font-semibold uppercase text-cyan-200">{locale === "hi-latn" ? "Hinglish" : "English"}</span>
);
