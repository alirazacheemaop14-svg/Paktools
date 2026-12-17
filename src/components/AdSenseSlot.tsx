interface AdSenseSlotProps {
  variant: "top-banner" | "sidebar";
  slotId?: string;
}

export function AdSenseSlot({ variant, slotId }: AdSenseSlotProps) {
  if (variant === "top-banner") {
    return (
      <aside
        aria-label="Advertisement"
        className="no-print w-full max-w-6xl mx-auto px-4 sm:px-6 my-4"
      >
        <div className="w-full min-h-[90px] bg-white border border-slate-200 rounded-xl flex flex-col sm:flex-row items-center justify-between px-5 py-3 gap-2">
          <div className="flex flex-col text-center sm:text-left">
            <span className="text-[11px] font-medium text-slate-400 tracking-wide">
              Advertisement · Google AdSense (728 × 90 Responsive)
            </span>
            <p className="text-xs text-slate-500 mt-0.5">
              Ad placement slot reserved for verified Pakistani &amp; global publishers{slotId ? ` (${slotId})` : ""}.
            </p>
          </div>
          <div className="text-xs font-mono tabular-nums text-emerald-700 bg-emerald-50 border border-emerald-200/80 px-3 py-1.5 rounded-lg whitespace-nowrap shrink-0">
            Leaderboard Ad Unit
          </div>
        </div>
      </aside>
    );
  }

  return (
    <aside
      aria-label="Sidebar Advertisement"
      className="no-print w-full bg-white border border-slate-200 rounded-xl p-5 flex flex-col items-center justify-center text-center min-h-[260px]"
    >
      <span className="text-[11px] font-medium text-slate-400 tracking-wide mb-2">
        Advertisement · Google AdSense (300 × 250)
      </span>
      <div className="w-full max-w-[260px] h-[180px] rounded-lg border border-dashed border-slate-300 bg-slate-50/70 flex flex-col items-center justify-center px-4">
        <p className="text-xs font-semibold text-slate-700">Sidebar Ad Space</p>
        <p className="text-[11px] text-slate-500 mt-1">
          Responsive display ad unit{slotId ? ` · ${slotId}` : ""}
        </p>
      </div>
    </aside>
  );
}
