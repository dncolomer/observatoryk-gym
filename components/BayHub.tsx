export function BayHub({
  minutes = 0,
  count = 0,
}: {
  minutes?: number;
  count?: number;
}) {
  const goal = 60;
  const pct = Math.min(100, Math.round((minutes / goal) * 100));
  const ticks = 12;
  const activeTicks = Math.min(ticks, Math.round((minutes / goal) * ticks));

  return (
    <div className="surface-card flex shrink-0 items-center justify-between gap-4 px-4 py-3">
      <div className="min-w-0">
        <div className="flex items-baseline gap-2">
          <span className="font-mono text-2xl font-semibold leading-none tracking-tight text-ink tabular-nums sm:text-[26px]">
            {minutes}
          </span>
          <span className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-accent">
            min this week
          </span>
        </div>
        <p className="mt-1 truncate text-[13px] leading-snug text-secondary">
          {count === 0
            ? "Unassisted thinking · 0 reps"
            : `${count} ${count === 1 ? "rep" : "reps"} logged · ${pct}% of 60m goal`}
        </p>
      </div>

      <div
        className="flex shrink-0 items-center gap-[3px]"
        aria-label={`${minutes} of ${goal} weekly minutes`}
      >
        {Array.from({ length: ticks }).map((_, i) => (
          <span
            key={i}
            className={`h-5 w-[4px] rounded-[1px] transition-colors ${
              i < activeTicks
                ? "bg-accent"
                : "bg-[rgba(157,217,255,0.14)]"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
