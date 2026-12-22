"use client";

import { useRef } from "react";

export function ThumbStepper({
  label,
  value,
  min = 0,
  max = 12,
  onChange,
  locked,
  match,
}: {
  label: string;
  value: number;
  min?: number;
  max?: number;
  onChange: (n: number) => void;
  locked?: boolean;
  match?: boolean | null;
}) {
  const start = useRef({ y: 0, v: 0 });

  const clamp = (n: number) => Math.max(min, Math.min(max, n));

  return (
    <div
      className={`flex min-h-0 flex-1 flex-col overflow-hidden rounded-none border ${
        match === false
          ? "border-danger bg-danger/10"
          : match === true
            ? "border-accent bg-accent/10"
            : "border-[rgba(124,200,255,0.28)] bg-surface"
      }`}
    >
      <button
        type="button"
        disabled={locked}
        aria-label={`Increase ${label}`}
        className="grid h-12 shrink-0 place-items-center text-2xl font-semibold text-accent-ice disabled:opacity-40"
        onClick={() => onChange(clamp(value + 1))}
      >
        +
      </button>
      <div
        className="flex min-h-0 flex-1 touch-none select-none flex-col items-center justify-center px-1"
        onPointerDown={(e) => {
          if (locked) return;
          (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
          start.current = { y: e.clientY, v: value };
        }}
        onPointerMove={(e) => {
          if (locked || !(e.currentTarget as HTMLElement).hasPointerCapture(e.pointerId)) return;
          const steps = Math.round((start.current.y - e.clientY) / 28);
          onChange(clamp(start.current.v + steps));
        }}
      >
        <span className="text-[11px] font-semibold uppercase tracking-wider text-accent-light">
          {label}
        </span>
        <span className="mt-1 font-mono text-[42px] font-bold leading-none tabular-nums text-[#f2f7ff]">
          {value}
        </span>
      </div>
      <button
        type="button"
        disabled={locked}
        aria-label={`Decrease ${label}`}
        className="grid h-12 shrink-0 place-items-center text-2xl font-semibold text-accent-ice disabled:opacity-40"
        onClick={() => onChange(clamp(value - 1))}
      >
        −
      </button>
    </div>
  );
}
