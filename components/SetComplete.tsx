"use client";

import { useEffect } from "react";
import { SolarBurst } from "@/components/BayHub";
import { gymAudio } from "@/lib/audio";
import { RPE_LABELS, type Rpe } from "@/lib/types";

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
  const rpes = [1, 2, 3, 4, 5] as const;
  useEffect(() => {
    void gymAudio.cue("complete");
  }, []);
  return (
    <div className="fixed inset-0 z-50 flex h-dvh max-h-dvh flex-col overflow-hidden bg-[#04060c]/95 px-4 pt-[max(0.5rem,env(safe-area-inset-top))] pb-[max(0.5rem,env(safe-area-inset-bottom))]">
      <div className="mx-auto flex h-full w-full max-w-md flex-col items-center justify-center text-center">
        <h1 className="font-display text-5xl leading-none text-amber glow-amber">
          Set Complete
        </h1>
        <div className="mt-2">
          <SolarBurst size={132} />
        </div>
        <p className="mt-2 font-display text-3xl tracking-wide">
          {elapsedLabel}{" "}
          <span className="text-lg text-muted">Unassisted</span>
        </p>
        {voicePct !== null && (
          <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.18em] text-plasma">
            Voice active {Math.round(voicePct * 100)}%
          </p>
        )}
        {deltaLine && (
          <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.16em] text-amber-hot">
            {deltaLine}
          </p>
        )}
        <p className="mt-4 text-[11px] uppercase tracking-[0.2em] text-muted">
          How heavy was that?
        </p>
        <div className="mt-2 grid w-full grid-cols-5 gap-1.5">
          {rpes.map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => onRpe(n)}
              className={`min-h-11 rounded-full border px-1 font-display text-base tracking-wide ${
                n >= 4
                  ? "border-amber bg-amber/15 text-amber-hot"
                  : "border-plasma/70 text-plasma"
              }`}
            >
              {RPE_LABELS[n]}
            </button>
          ))}
        </div>
        <p className="mt-3 text-[10px] uppercase tracking-[0.16em] text-muted">
          Tap an RPE to log the rep
        </p>
      </div>
    </div>
  );
}
