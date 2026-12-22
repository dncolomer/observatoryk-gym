"use client";

import Link from "next/link";
import { MusicToggle } from "@/components/MusicToggle";
import { withBasePath } from "@/lib/paths";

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
    <header className="shrink-0">
      <div className="flex items-center justify-between gap-2">
        <Link
          href={withBasePath("/")}
          className="chip grid h-9 w-9 shrink-0 place-items-center text-lg"
          aria-label="Exit set"
        >
          ×
        </Link>
        <p className="font-display text-4xl leading-none text-char">{formatClock(remainingMs)}</p>
        <div className="flex shrink-0 items-center gap-1">
          <MusicToggle compact />
          <button
            type="button"
            onClick={onToggleQuiet}
            className={`whitespace-nowrap px-2 py-1 font-mono text-[10px] uppercase tracking-wider ${
              quiet ? "chip" : "chip-on"
            }`}
            aria-pressed={!quiet}
          >
            {quiet ? "Type" : "Talk"}
          </button>
        </div>
      </div>
      <p className="mt-1 truncate text-center font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
        {kicker}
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
    <div className="shrink-0">
      <label className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
        {quiet ? "Type the chain" : "Spoken stream (local)"}
      </label>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={2}
        placeholder={
          quiet ? "Quiet mode. Type here." : "Talk it through. Words land here."
        }
        className="input-ink mt-0.5 h-12 w-full resize-none px-2 py-1 text-sm"
      />
    </div>
  );
}
