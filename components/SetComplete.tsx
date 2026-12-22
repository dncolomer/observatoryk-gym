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
    <div className="fixed inset-0 z-50 overflow-y-auto bg-[#04060c]/95 px-4 py-8">
      <div className="mx-auto flex min-h-full max-w-md flex-col items-center justify-center text-center">
        <h1 className="font-display text-6xl text-amber glow-amber sm:text-7xl">
          Set Complete
        </h1>
        <div className="mt-4">
          <SolarBurst size={240} />
        </div>
        <p className="mt-6 font-display text-4xl tracking-wide">
          {elapsedLabel}{" "}
          <span className="text-xl text-muted">Unassisted</span>
        </p>
        {voicePct !== null && (
          <p className="mt-2 font-mono text-sm uppercase tracking-[0.2em] text-plasma">
            Voice active {Math.round(voicePct * 100)}%
          </p>
        )}
        {deltaLine && (
          <p className="mt-1 font-mono text-sm uppercase tracking-[0.18em] text-amber-hot">
            {deltaLine}
          </p>
        )}
        <p className="mt-8 text-sm uppercase tracking-[0.22em] text-muted">
          How heavy was that?
        </p>
        <div className="mt-4 grid w-full grid-cols-2 gap-2 sm:grid-cols-5">
          {rpes.map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => onRpe(n)}
              className={`min-h-12 rounded-full border px-3 font-display text-xl tracking-wide ${
                n >= 4
                  ? "border-amber bg-amber/15 text-amber-hot shadow-[0_0_18px_rgba(255,176,0,0.35)]"
                  : "border-plasma/70 text-plasma shadow-[0_0_12px_rgba(25,215,255,0.25)]"
              }`}
            >
              {RPE_LABELS[n]}
            </button>
          ))}
        </div>
        <p className="mt-6 text-xs uppercase tracking-[0.18em] text-muted">
          Tap an RPE to log the rep to this device
        </p>
        <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.22em] text-white/40">
          0 bytes leave this device
        </p>
      </div>
    </div>
  );
}
