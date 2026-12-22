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
      <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2">
        <div className="flex justify-start">
          <Link
            href={withBasePath("/")}
            className="btn-ghost grid h-10 w-10 shrink-0 place-items-center rounded-xl text-xl leading-none"
            aria-label="Exit set"
          >
            ×
          </Link>
        </div>
        <p className="text-center font-mono text-2xl font-semibold tracking-tight text-text sm:text-3xl">
          {formatClock(remainingMs)}
        </p>
        <div className="flex shrink-0 items-center justify-end gap-1.5">
          <MusicToggle compact />
          <button
            type="button"
            onClick={onToggleQuiet}
            className={`whitespace-nowrap rounded-lg px-2.5 py-1.5 text-xs font-medium ${
              quiet ? "pill" : "pill-on"
            }`}
            aria-pressed={!quiet}
          >
            {quiet ? "Type" : "Talk"}
          </button>
        </div>
      </div>
      <p className="mt-1 truncate text-center font-mono text-xs text-muted">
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
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-label={quiet ? "Type your thoughts" : "Local transcript"}
        placeholder={
          quiet
            ? "Quiet mode: type your notes here..."
            : "Local transcript appears here..."
        }
        className="input-dark h-11 w-full rounded-xl px-3.5 text-sm"
      />
    </div>
  );
}
