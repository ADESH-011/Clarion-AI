import React from "react";
export const BookingReceiptCard: React.FC<{ quoteId: string; totalInr: string }> = ({ quoteId, totalInr }) => (
  <div className="rounded-lg border border-emerald-500/30 bg-slate-900 p-3 text-xs text-slate-200">Ref {quoteId} — Paid {totalInr}</div>
);
