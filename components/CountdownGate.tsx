"use client";

import { useEffect, useState } from "react";
import { LiftArt } from "@/components/LiftArt";
import { gymAudio } from "@/lib/audio";
import { loadBound } from "@/lib/session";
import type { BoundMinutes, LiftId } from "@/lib/types";

export function CountdownGate({
  lift,
  onStart,
}: {
  lift: LiftId;
  onStart: (bound: BoundMinutes) => void;
}) {
  const [count, setCount] = useState<3 | 2 | 1 | "GO">(3);
  const bound = loadBound(lift);

  useEffect(() => {
    void gymAudio.countdownPip(count);
    const ms = count === "GO" ? 520 : 720;
    const id = window.setTimeout(() => {
      if (count === 3) setCount(2);
      else if (count === 2) setCount(1);
      else if (count === 1) setCount("GO");
      else onStart(bound);
    }, ms);
    return () => window.clearTimeout(id);
  }, [count, bound, onStart]);

  return (
    <div className="relative flex h-[var(--gym-h)] max-h-[var(--gym-h)] items-center justify-center overflow-hidden">
      <LiftArt lift={lift} className="absolute inset-0 h-full w-full opacity-30" />
      <div className="absolute inset-0 bg-[#04080f]/80" />
      <p
        key={String(count)}
        className={`pop-in relative font-mono font-bold leading-none ${
          count === "GO"
            ? "text-7xl text-accent-ice"
            : "text-[7rem] text-accent"
        }`}
      >
        {count}
      </p>
    </div>
  );
}
