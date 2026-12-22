"use client";

import { useEffect } from "react";
import { gymAudio } from "@/lib/audio";
import type { Rpe } from "@/lib/types";

const EFFORT: { rpe: Rpe; label: string }[] = [
  { rpe: 1, label: "Light" },
  { rpe: 3, label: "Solid" },
  { rpe: 4, label: "Heavy" },
  { rpe: 5, label: "Max" },
];

export function SetComplete({
  elapsedLabel,
  voicePct,
  deltaLine,
  onRpe,
}: {
  elapsedLabel: string;
  voicePct: number | null;
  deltaLine?: string;
  onRpe: (rpe: Rpe) => void;
}) {
  useEffect(() => {
    void gymAudio.cue("complete");
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex h-dvh max-h-dvh flex-col overflow-hidden bg-void px-4 pt-[max(1rem,env(safe-area-inset-top))] pb-[max(1rem,env(safe-area-inset-bottom))]">
      <div className="mx-auto flex h-full w-full max-w-md flex-col items-center justify-center text-center">
        <div className="countdown-pop grid h-16 w-16 place-items-center rounded-2xl border border-[#64b5ff] bg-card text-accent">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-8 w-8"
            aria-hidden="true"
          >
            <polyline points="5 12.5 10 17.5 19 7.5" />
          </svg>
        </div>

        <p className="mt-5 font-mono text-xs uppercase tracking-[0.16em] text-accent">
          Set complete
        </p>

        <p className="mt-2 font-mono text-4xl font-semibold tracking-tight text-ink tabular-nums sm:text-5xl">
          {elapsedLabel}
        </p>
        <p className="mt-1 text-[15px] text-secondary">
          Unassisted thinking
        </p>

        {(voicePct !== null || deltaLine) && (
          <div className="surface-card mt-5 flex w-full flex-col gap-1.5 px-4 py-3 text-sm">
            {voicePct !== null && (
              <p className="font-mono text-[13px] text-ice">
                Voice active {Math.round(voicePct * 100)}%
              </p>
            )}
            {deltaLine && (
              <p className="font-mono text-[13px] text-secondary">
                {deltaLine}
              </p>
            )}
          </div>
        )}

        <p className="mt-6 text-[15px] font-medium text-ink">
          How heavy did that feel?
        </p>
        <div className="mt-3 grid w-full grid-cols-4 gap-2">
          {EFFORT.map((s) => (
            <button
              key={s.rpe}
              type="button"
              onClick={() => onRpe(s.rpe)}
              className="btn-secondary min-h-12 px-2 text-sm font-medium hover:border-[#64b5ff] hover:text-ice"
            >
              {s.label}
            </button>
          ))}
        </div>
        <p className="mt-3 text-[13px] text-secondary">
          Tap an effort level to save this rep locally.
        </p>
      </div>
    </div>
  );
}
