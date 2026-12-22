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
    <div className="fixed inset-0 z-50 flex h-dvh max-h-dvh flex-col overflow-hidden bg-paper px-4 pt-[max(0.5rem,env(safe-area-inset-top))] pb-[max(0.5rem,env(safe-area-inset-bottom))]">
      <div className="mx-auto flex h-full w-full max-w-md flex-col items-center justify-center text-center">
        <div className="stamp-burst relative grid h-32 w-56 place-items-center">
          <svg viewBox="0 0 220 120" className="absolute inset-0 h-full w-full">
            <ellipse
              cx="110"
              cy="60"
              rx="100"
              ry="48"
              fill="none"
              stroke="#a84815"
              strokeWidth="6"
            />
            <ellipse
              cx="110"
              cy="60"
              rx="92"
              ry="40"
              fill="none"
              stroke="#ba4711"
              strokeWidth="1.5"
              strokeDasharray="4 3"
            />
          </svg>
          <p className="relative font-display text-[2.15rem] leading-[0.85] text-rust">
            SET
            <br />
            COMPLETE
          </p>
        </div>
        <p className="mt-3 font-display text-3xl text-char">
          {elapsedLabel}{" "}
          <span className="font-mono text-sm uppercase tracking-[0.12em] text-muted">
            Unassisted
          </span>
        </p>
        {voicePct !== null && (
          <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.16em] text-steel">
            Voice active {Math.round(voicePct * 100)}%
          </p>
        )}
        {deltaLine && (
          <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.14em] text-rust">
            {deltaLine}
          </p>
        )}
        <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
          How heavy was that?
        </p>
        <div className="mt-2 grid w-full grid-cols-4 gap-1.5">
          {STAMPS.map((s) => (
            <button
              key={s.rpe}
              type="button"
              onClick={() => onRpe(s.rpe)}
              className={`min-h-11 border-2 border-ink px-1 font-mono text-[11px] uppercase tracking-wide ${
                s.rpe >= 4 ? "bg-rust text-paper-hot" : "bg-paper-hot text-ink"
              }`}
              style={{ boxShadow: "2px 2px 0 #203343" }}
            >
              {s.label}
            </button>
          ))}
        </div>
        <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
          Tap a stamp to log the rep
        </p>
      </div>
    </div>
  );
}
