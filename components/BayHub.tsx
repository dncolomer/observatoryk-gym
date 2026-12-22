export function BayHub({
  size = 160,
  minutes = 0,
}: {
  size?: number;
  minutes?: number;
}) {
  const cap = 60;
  const t = Math.min(1, minutes / cap);
  const start = -210;
  const sweep = 240;
  const angle = start + t * sweep;
  const rad = ((angle - 90) * Math.PI) / 180;
  const cx = 100;
  const cy = 108;
  const r = 62;
  const nx = cx + Math.cos(rad) * (r - 8);
  const ny = cy + Math.sin(rad) * (r - 8);

  return (
    <div
      className="relative mx-auto shrink-0"
      style={{ width: size, height: size }}
      aria-hidden
    >
      <svg viewBox="0 0 200 200" className="h-full w-full">
        <circle
          cx={cx}
          cy={cy}
          r="78"
          fill="#f5eedc"
          stroke="#203343"
          strokeWidth="2.4"
        />
        <circle
          cx={cx}
          cy={cy}
          r="68"
          fill="none"
          stroke="#203343"
          strokeWidth="1.2"
          strokeDasharray="2 5"
          opacity="0.45"
        />
        {Array.from({ length: 13 }).map((_, i) => {
          const a = start + (i / 12) * sweep;
          const rr = ((a - 90) * Math.PI) / 180;
          const inner = i % 3 === 0 ? 50 : 56;
          return (
            <line
              key={i}
              x1={cx + Math.cos(rr) * inner}
              y1={cy + Math.sin(rr) * inner}
              x2={cx + Math.cos(rr) * 64}
              y2={cy + Math.sin(rr) * 64}
              stroke="#203343"
              strokeWidth={i % 3 === 0 ? 2 : 1}
            />
          );
        })}
        <path
          d={`M ${cx} ${cy} L ${nx} ${ny}`}
          stroke="#a84815"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <circle cx={cx} cy={cy} r="6" fill="#a84815" stroke="#203343" strokeWidth="1.4" />
        <circle cx={cx} cy={cy} r="2.2" fill="#f5eedc" />
      </svg>
      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center pt-3 text-center">
        <div className="font-display text-[2.35rem] leading-none text-char">
          {minutes}
          <span className="ml-0.5 font-mono text-[0.7rem] uppercase tracking-[0.14em] text-rust">
            min
          </span>
        </div>
        <div className="mt-0.5 max-w-[7.5rem] font-mono text-[8px] uppercase tracking-[0.14em] text-muted">
          Unassisted this week
        </div>
      </div>
    </div>
  );
}
