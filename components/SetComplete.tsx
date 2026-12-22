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
    <div className="fixed inset-0 z-50 flex h-dvh max-h-dvh flex-col overflow-hidden bg-[#04080f]/95 px-4 pt-[max(0.75rem,env(safe-area-inset-top))] pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-sm">
      <div className="mx-auto flex h-full w-full max-w-md flex-col items-center justify-center text-center">
        <div className="pop-in inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/15 px-4 py-1.5 font-mono text-xs uppercase tracking-widest text-accent-ice">
          Set complete
        </div>

        <p className="mt-4 font-mono text-5xl font-bold tracking-tight text-text sm:text-6xl">
          {elapsedLabel}
        </p>
        <p className="mt-1 text-sm text-muted">Unassisted focus</p>

        <div className="mt-5 flex w-full flex-col gap-2">
          {voicePct !== null && (
            <div className="panel flex items-center justify-between rounded-xl px-4 py-3 text-sm">
              <span className="text-muted">Voice active</span>
              <span className="font-mono font-semibold text-accent-light">
                {Math.round(voicePct * 100)}%
              </span>
            </div>
          )}
          {deltaLine && (
            <div className="panel flex items-center justify-between rounded-xl px-4 py-3 text-sm">
              <span className="text-muted">Result</span>
              <span className="font-mono font-semibold text-text">{deltaLine}</span>
            </div>
          )}
        </div>

        <p className="mt-6 text-sm font-medium text-muted">
          How heavy did that feel?
        </p>
        <div className="mt-2.5 grid w-full grid-cols-4 gap-2">
          {STAMPS.map((s) => (
            <button
              key={s.rpe}
              type="button"
              onClick={() => onRpe(s.rpe)}
              className={`min-h-12 rounded-xl text-sm font-semibold ${
                s.rpe >= 4 ? "btn-primary" : "btn-ghost"
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
        <p className="mt-3 text-xs text-muted">
          Tap one to save to your device
        </p>
      </div>
    </div>
  );
}
