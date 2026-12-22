"use client";

import Link from "next/link";
import { MusicToggle } from "@/components/MusicToggle";
import { withBase } from "@/lib/paths";

export function formatClock(ms: number) {
  const s = Math.max(0, Math.ceil(ms / 1000));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
}

export function WorkoutHeader({
  kicker,
  remainingMs,
  quiet,
  onToggleQuiet,
}: {
  kicker: string;
  remainingMs: number;
  quiet: boolean;
  onToggleQuiet: () => void;
}) {
  return (
    <header className="px-4 pt-4">
      <div className="flex items-center justify-between gap-2">
        <Link
          href={withBase("/")}
          className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/20 text-lg"
          aria-label="Exit set"
        >
          ×
        </Link>
        <div className="flex shrink-0 items-center gap-1.5">
          <MusicToggle compact />
          <button
            type="button"
            onClick={onToggleQuiet}
            className={`whitespace-nowrap rounded-full border px-2 py-1 text-[10px] uppercase tracking-wider ${
              quiet
                ? "border-white/20 text-muted"
                : "border-plasma/70 text-plasma"
            }`}
            aria-pressed={!quiet}
          >
            {quiet ? "Type instead" : "Talking"}
          </button>
        </div>
      </div>
      <p className="mt-2 text-center font-mono text-[10px] uppercase tracking-[0.18em] text-white/70">
        {kicker}
      </p>
      <p className="mt-1 text-center font-display text-7xl leading-none tracking-wide text-white sm:text-8xl">
        {formatClock(remainingMs)}
      </p>
    </header>
  );
}

export function TranscriptPane({
  value,
  onChange,
  quiet,
}: {
  value: string;
  onChange: (v: string) => void;
  quiet: boolean;
}) {
  return (
    <div className="px-4">
      <label className="text-[10px] uppercase tracking-[0.2em] text-muted">
        {quiet ? "Type the chain" : "Spoken stream (local)"}
      </label>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={3}
        placeholder={
          quiet
            ? "Quiet mode. Type the reasoning here."
            : "Talk it through. Words land here if speech recognition is on."
        }
        className="mt-1 w-full rounded-2xl border border-white/15 bg-black/40 px-3 py-2 text-sm outline-none focus:border-plasma"
      />
    </div>
  );
}
