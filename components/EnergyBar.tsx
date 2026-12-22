export function EnergyBar({ energy, talkingPct }: { energy: number; talkingPct: number }) {
  return (
    <div className="flex h-9 w-full items-center gap-2">
      <div className="h-3 min-w-0 flex-1 overflow-hidden rounded-none border border-[#5aaeff]/40 bg-[#071018]">
        <div
          className="h-full rounded-none bg-accent transition-[width] duration-100"
          style={{ width: `${Math.max(0, Math.min(100, energy))}%` }}
        />
      </div>
      <p className="shrink-0 font-mono text-[11px] font-semibold tabular-nums tracking-wide text-accent-ice">
        {talkingPct}% TALKING
      </p>
    </div>
  );
}
