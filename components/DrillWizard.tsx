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
    const saved = loadBound(lift);
    setBound(saved);
    if (loadSkipIntro()) setPhase("example");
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
        <p className="font-mono text-sm uppercase tracking-widest text-muted">{title}</p>
        <p
          key={String(count)}
          className={`pop-in mt-4 font-mono font-bold leading-none ${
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
          className="pill rounded-lg px-3 py-1.5 text-xs font-medium"
        >
          ← Back
        </Link>
        <span className="font-mono text-xs text-muted">
          Step {phase === "how" ? "1" : "2"} of 2
        </span>
        <MusicToggle compact />
      </div>

      <div className="relative min-h-32 w-full flex-1 overflow-hidden rounded-2xl border border-[rgba(124,200,255,0.22)]">
        <LiftArt lift={lift} className="absolute inset-0 h-full w-full" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#04080f]/95 via-[#04080f]/35 to-transparent" />
        <div className="absolute bottom-3.5 left-4 right-4 sm:bottom-5 sm:left-5 sm:right-5">
          <p className="font-mono text-xs uppercase tracking-wider text-accent-light">
            {phase === "how" ? "How it works" : "Quick example"}
          </p>
          <h1 className="mt-0.5 text-2xl font-bold leading-tight text-text sm:text-3xl">
            {phase === "how" ? meta.name : title}
          </h1>
        </div>
      </div>

      {phase === "how" ? (
        <div className="flex shrink-0 flex-col pt-3.5 sm:pt-4">
          <div className="panel flex flex-col gap-3 rounded-2xl p-4 sm:p-5">
            <p className="text-[15px] leading-relaxed text-text sm:text-[17px]">
              {meta.how}
            </p>
            <p className="text-[15px] leading-relaxed text-accent-light sm:text-[17px]">
              {meta.talk}
            </p>
          </div>
          <div className="flex flex-col gap-2 pt-3.5 sm:pt-4">
            <button
              type="button"
              className="btn-primary min-h-12 w-full rounded-xl text-base"
              onClick={() => setPhase("example")}
            >
              Next
            </button>
            <button
              type="button"
              className="min-h-9 text-center text-sm text-muted underline underline-offset-4 hover:text-text"
              onClick={() => {
                saveSkipIntro();
                setPhase("example");
              }}
            >
              Skip intro next time
            </button>
          </div>
        </div>
      ) : (
        <div className="flex shrink-0 flex-col pt-3.5 sm:pt-4">
          <div className="panel rounded-2xl p-4 sm:p-5">
            <p className="text-[15px] leading-relaxed text-text sm:text-[17px]">
              {example}
            </p>
          </div>

          <div className="mt-3.5 shrink-0">
            <p className="text-sm font-medium text-muted">Pick a duration</p>
            <div className="mt-2 grid grid-cols-3 gap-2.5">
              {([3, 5, 10] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => {
                    setBound(m);
                    saveBound(lift, m);
                  }}
                  className={`min-h-12 rounded-xl font-mono text-base font-semibold ${
                    bound === m ? "pill-on" : "pill"
                  }`}
                >
                  {m} min
                </button>
              ))}
            </div>
          </div>

          <button
            type="button"
            className="btn-primary mt-4 min-h-13 w-full rounded-xl text-lg tracking-wide"
            onClick={() => {
              saveBound(lift, bound);
              setPhase("count");
              setCount(3);
            }}
          >
            Start
          </button>
        </div>
      )}
    </Screen>
  );
}
