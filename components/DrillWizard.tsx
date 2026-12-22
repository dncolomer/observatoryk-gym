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
      <Screen className="items-center justify-center">
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">{title}</p>
        <p
          className={`stamp-burst mt-3 font-display leading-none ${
            count === "GO" ? "text-8xl text-rust" : "text-[8.5rem] text-ink"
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
          href={withBasePath(`/lift/${lift}`)}
          className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted"
        >
          ← Back
        </Link>
        <MusicToggle compact />
      </div>
      <LiftArt lift={lift} className="mt-2 h-[4.6rem] w-full shrink-0 border-2 border-ink" />

      {phase === "how" ? (
        <div className="flex min-h-0 flex-1 flex-col">
          <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.16em] text-steel">
            How it works
          </p>
          <h1 className="mt-1 font-display text-3xl leading-none text-char">{meta.name}</h1>
          <p className="mt-3 text-[15px] leading-snug text-char">{meta.how}</p>
          <p className="mt-2 text-[15px] leading-snug text-steel">{meta.talk}</p>
          <div className="mt-auto flex flex-col gap-2 pt-3">
            <button
              type="button"
              className="btn-stamp min-h-11 w-full font-display text-2xl"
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
          <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.16em] text-rust">
            Quick example
          </p>
          <h1 className="mt-1 font-display text-3xl leading-none text-char">{title}</h1>
          <p className="mt-2 text-[15px] leading-snug text-char">{example}</p>
          <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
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
                className={`min-h-10 flex-1 font-display text-xl ${
                  bound === m ? "chip-on" : "chip"
                }`}
              >
                {m}m
              </button>
            ))}
          </div>
          <button
            type="button"
            className="btn-stamp mt-auto min-h-12 w-full font-display text-3xl"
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
