"use client";

import { useRef } from "react";

const LOG_MIN = 2;
const LOG_MAX = 7;

export function formatGuess(n: number): string {
  if (n >= 1_000_000) {
    const m = n / 1_000_000;
    return `${Number.isInteger(m) || m >= 10 ? Math.round(m) : m.toFixed(1)}M`;
  }
  if (n >= 100_000) return `${Math.round(n / 1000)}K`;
  return Math.round(n).toLocaleString("en-US");
}

export function guessFromLog(log: number): number {
  return Math.round(10 ** log);
}

export function LogSlider({
  log,
  onChange,
  markerLog,
}: {
  log: number;
  onChange: (log: number) => void;
  markerLog?: number;
}) {
  const track = useRef<HTMLDivElement>(null);
  const pct = ((log - LOG_MIN) / (LOG_MAX - LOG_MIN)) * 100;
  const markerPct =
    markerLog === undefined
      ? null
      : ((markerLog - LOG_MIN) / (LOG_MAX - LOG_MIN)) * 100;

  const setFromX = (clientX: number) => {
    const el = track.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const t = Math.max(0, Math.min(1, (clientX - r.left) / r.width));
    onChange(LOG_MIN + t * (LOG_MAX - LOG_MIN));
  };

  return (
    <div className="w-full">
      <div
        ref={track}
        className="relative flex h-12 w-full touch-none items-center"
        onPointerDown={(e) => {
          (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
          setFromX(e.clientX);
        }}
        onPointerMove={(e) => {
          if (!(e.currentTarget as HTMLElement).hasPointerCapture(e.pointerId)) return;
          setFromX(e.clientX);
        }}
      >
        <div className="absolute inset-x-1 top-1/2 h-2 -translate-y-1/2 rounded-full bg-surface-2" />
        <div
          className="absolute left-1 top-1/2 h-2 -translate-y-1/2 rounded-full bg-accent/70"
          style={{ width: `calc(${pct}% - 8px)` }}
        />
        {markerPct !== null && (
          <div
            className="absolute top-1/2 h-5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent-ice"
            style={{ left: `${markerPct}%` }}
            aria-hidden
          />
        )}
        <div
          className="absolute top-1/2 h-11 w-11 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-accent-ice bg-accent shadow-[0_0_18px_rgba(77,166,255,0.55)]"
          style={{ left: `${pct}%` }}
        />
      </div>
      <div className="mt-1 flex justify-between px-1 font-mono text-[10px] text-muted">
        <span>10²</span>
        <span>10³</span>
        <span>10⁴</span>
        <span>10⁵</span>
        <span>10⁶</span>
      </div>
    </div>
  );
}

export const FERMI_LOG_MIN = LOG_MIN;
export const FERMI_LOG_MAX = LOG_MAX;
