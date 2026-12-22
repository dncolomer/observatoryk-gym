"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { MusicToggle } from "@/components/MusicToggle";
import { Screen } from "@/components/Screen";
import { gymAudio } from "@/lib/audio";
import {
  loadBound,
  loadSkipIntro,
  saveBound,
  saveSkipIntro,
} from "@/lib/session";
import { withBase } from "@/lib/paths";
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
      <Screen className="items-center justify-center">
        <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">
          {title}
        </p>
        <p
          className={`mt-4 font-display leading-none tracking-wide ${
            count === "GO"
              ? "text-8xl text-amber glow-amber"
              : "text-[9rem] text-plasma glow-plasma"
          }`}
        >
          {count}
        </p>
      </Screen>
    );
  }

  return (
    <Screen>
      <div className="flex shrink-0 items-center justify-between gap-2">
        <Link
          href={withBase(`/lift/${lift}`)}
          className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted"
        >
          ← Back
        </Link>
        <MusicToggle compact />
      </div>

      {phase === "how" ? (
        <div className="flex min-h-0 flex-1 flex-col">
          <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.2em] text-plasma">
            How it works
          </p>
          <h1 className="mt-1 font-display text-4xl leading-none tracking-wide">
            {meta.name}
          </h1>
          <p className="mt-4 text-[15px] leading-snug text-white/90">{meta.how}</p>
          <p className="mt-3 text-[15px] leading-snug text-plasma">{meta.talk}</p>
          <div className="mt-auto flex flex-col gap-3 pt-4">
            <button
              type="button"
              className="btn-solar min-h-12 w-full rounded-full font-display text-2xl tracking-wide"
              onClick={() => setPhase("example")}
            >
              Next
            </button>
            <button
              type="button"
              className="text-center text-sm text-muted underline"
              onClick={() => {
                saveSkipIntro();
                setPhase("example");
              }}
            >
              Skip intro
            </button>
          </div>
        </div>
      ) : (
        <div className="flex min-h-0 flex-1 flex-col">
          <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.2em] text-amber">
            Quick example
          </p>
          <h1 className="mt-1 font-display text-4xl leading-none tracking-wide">
            {title}
          </h1>
          <p className="mt-3 text-[15px] leading-snug text-white/90">{example}</p>
          <p className="mt-5 text-[11px] uppercase tracking-[0.2em] text-muted">
            Duration
          </p>
          <div className="mt-2 flex gap-2">
            {([3, 5, 10] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => {
                  setBound(m);
                  saveBound(lift, m);
                }}
                className={`min-h-11 flex-1 rounded-full border font-display text-xl ${
                  bound === m
                    ? "border-amber bg-amber/15 text-amber-hot"
                    : "border-white/20 text-white/70"
                }`}
              >
                {m}m
              </button>
            ))}
          </div>
          <button
            type="button"
            className="btn-solar mt-auto min-h-14 w-full rounded-full font-display text-3xl tracking-[0.1em]"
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
