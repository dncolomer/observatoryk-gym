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
        <div className="flex items-center gap-3">
          <Link
            href={withBasePath("/")}
            className="pill grid h-9 w-9 shrink-0 place-items-center text-lg text-secondary hover:text-ink"
            aria-label="Exit drill"
          >
            ×
          </Link>
          <p className="font-mono text-2xl font-semibold leading-none tracking-tight text-ink tabular-nums sm:text-[28px]">
            {formatClock(remainingMs)}
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-1.5">
          <MusicToggle compact />
          <button
            type="button"
            onClick={onToggleQuiet}
            className={`min-h-9 whitespace-nowrap px-3 font-mono text-xs font-medium ${
              quiet ? "pill" : "pill-active"
            }`}
            aria-pressed={!quiet}
          >
            {quiet ? "Type" : "Talk"}
          </button>
        </div>
      </div>
      <p className="mt-1.5 truncate font-mono text-xs tracking-[0.06em] text-secondary">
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
    <div className="mt-2 shrink-0">
      <label className="sr-only">
        {quiet ? "Type your thoughts" : "Spoken transcript (local)"}
      </label>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={1}
        placeholder={
          quiet
            ? "Quiet mode — type your reasoning here…"
            : "Local transcript (or type notes here)…"
        }
        className="input-field h-[46px] w-full resize-none px-3.5 py-2.5 text-sm leading-snug"
      />
    </div>
  );
}
