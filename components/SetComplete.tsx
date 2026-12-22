"use client";

import { useEffect } from "react";
import { gymAudio } from "@/lib/audio";
import type { Rpe } from "@/lib/types";

const STAMPS: { rpe: Rpe; label: string }[] = [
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
    <div className="absolute inset-0 z-50 flex h-full max-h-full flex-col overflow-hidden bg-[#04080f] px-4 pt-[max(0.75rem,env(safe-area-inset-top))] pb-[max(0.75rem,env(safe-area-inset-bottom))]">
      <div className="mx-auto flex h-full w-full max-w-md flex-col items-center justify-center text-center">
        <p className="font-mono text-6xl font-bold tracking-tight text-[#f2f7ff] sm:text-7xl">
          {elapsedLabel}
        </p>
        {deltaLine ? (
          <p className="mt-3 text-lg font-medium leading-snug text-[#f2f7ff]">{deltaLine}</p>
        ) : voicePct !== null ? (
          <p className="mt-3 text-base text-muted">{Math.round(voicePct * 100)}% talking</p>
        ) : (
          <p className="mt-3 text-base text-muted">Set complete</p>
        )}

        <div className="mt-10 grid w-full grid-cols-4 gap-2">
          {STAMPS.map((s) => (
            <button
              key={s.rpe}
              type="button"
              onClick={() => onRpe(s.rpe)}
              className={`min-h-14 rounded-none text-base font-semibold ${
                s.rpe >= 4 ? "btn-primary" : "btn-ghost"
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
