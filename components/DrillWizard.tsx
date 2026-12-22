"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { LiftArt } from "@/components/LiftArt";
import { MusicToggle } from "@/components/MusicToggle";
import { Screen } from "@/components/Screen";
import { gymAudio } from "@/lib/audio";
import {
  loadBound,
  loadSkipIntro,
  saveBound,
  saveSkipIntro,
} from "@/lib/session";
import { withBasePath } from "@/lib/paths";
import { LIFT_META, type BoundMinutes, type LiftId } from "@/lib/types";

type GatePhase = "how" | "example" | "count";

export function DrillWizard({
  lift,
  title,
  example,
  initialBound,
  onStart,
}: {
  lift: LiftId;
  title: string;
  example: string;
  initialBound: BoundMinutes;
  onStart: (bound: BoundMinutes) => void;
}) {
  const meta = LIFT_META[lift];
  const [phase, setPhase] = useState<GatePhase>("how");
  const [bound, setBound] = useState<BoundMinutes>(initialBound);
  const [count, setCount] = useState<3 | 2 | 1 | "GO" | null>(null);

  useEffect(() => {
    const t = window.setTimeout(() => {
      setBound(loadBound(lift));
      if (loadSkipIntro()) setPhase("example");
    }, 0);
    return () => window.clearTimeout(t);
  }, [lift]);

  useEffect(() => {
    if (phase !== "count" || count === null) return;
    void gymAudio.countdownPip(count);
    const ms = count === "GO" ? 520 : 720;
    const id = window.setTimeout(() => {
      if (count === 3) setCount(2);
      else if (count === 2) setCount(1);
      else if (count === 1) setCount("GO");
      else onStart(bound);
    }, ms);
    return () => window.clearTimeout(id);
  }, [phase, count, bound, onStart]);

  if (phase === "count" && count !== null) {
    return (
      <Screen className="items-center justify-center text-center">
        <p
          key={String(count)}
          className={`pop-in font-mono font-bold leading-none ${
            count === "GO"
              ? "text-7xl text-accent-ice sm:text-8xl"
              : "text-[7rem] text-accent sm:text-[9rem]"
          }`}
        >
          {count}
        </p>
      </Screen>
    );
  }

  return (
    <Screen>
      <div className="flex shrink-0 items-center justify-between gap-2 pb-2">
        <Link
          href={withBasePath(`/lift/${lift}`)}
          className="pill rounded-none px-3 py-1.5 text-xs font-medium"
        >
          ← Back
        </Link>
        <MusicToggle compact />
      </div>

      <div className="relative min-h-0 w-full flex-1 overflow-hidden rounded-none">
        <LiftArt lift={lift} className="absolute inset-0 h-full w-full" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#04080f] via-[#04080f]/70 to-[#04080f]/20" />
        <div className="relative flex h-full flex-col justify-end p-4 sm:p-6">
          <h1 className="text-2xl font-bold leading-tight tracking-tight text-[#f2f7ff] sm:text-3xl">
            {phase === "how" ? meta.name : title}
          </h1>
          <p className="mt-3 max-w-prose text-lg font-medium leading-snug text-[#f2f7ff] sm:text-xl sm:leading-normal">
            {phase === "how" ? meta.how : example}
          </p>
        </div>
      </div>

      {phase === "how" ? (
        <div className="flex shrink-0 flex-col gap-2 pt-3">
          <button
            type="button"
            className="btn-primary min-h-12 w-full rounded-none text-base"
            onClick={() => setPhase("example")}
          >
            Next
          </button>
          <button
            type="button"
            className="min-h-8 text-center text-xs text-muted underline underline-offset-4 hover:text-text"
            onClick={() => {
              saveSkipIntro();
              setPhase("example");
            }}
          >
            Skip intro next time
          </button>
        </div>
      ) : (
        <div className="flex shrink-0 flex-col pt-3">
          <div className="grid grid-cols-3 gap-2">
            {([3, 5, 10] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => {
                  setBound(m);
                  saveBound(lift, m);
                }}
                className={`min-h-11 rounded-none font-mono text-sm font-semibold ${
                  bound === m ? "pill-on" : "pill"
                }`}
              >
                {m}m
              </button>
            ))}
          </div>
          <button
            type="button"
            className="btn-primary mt-3 min-h-12 w-full rounded-none text-base tracking-wide"
            onClick={() => {
              saveBound(lift, bound);
              setPhase("count");
              setCount(3);
            }}
          >
            START
          </button>
        </div>
      )}
    </Screen>
  );
}
