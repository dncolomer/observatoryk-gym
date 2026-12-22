"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { LiftBadge } from "@/components/LiftArt";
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
        <LiftBadge lift={lift} size="lg" />
        <p className="mt-4 font-mono text-sm uppercase tracking-[0.14em] text-secondary">
          {title}
        </p>
        <p
          key={String(count)}
          className={`countdown-pop mt-4 font-mono font-semibold leading-none tabular-nums ${
            count === "GO"
              ? "text-7xl tracking-tight text-accent sm:text-8xl"
              : "text-8xl text-ink sm:text-[7.5rem]"
          }`}
        >
          {count}
        </p>
      </Screen>
    );
  }

  return (
    <Screen>
      <header className="flex shrink-0 items-center justify-between gap-2">
        <Link
          href={withBasePath(`/lift/${lift}`)}
          className="pill inline-flex min-h-9 items-center gap-1.5 px-3 text-sm font-medium text-secondary hover:text-ink"
        >
          <span aria-hidden="true">←</span>
          <span>Back</span>
        </Link>
        <div className="flex items-center gap-2.5">
          <span className="font-mono text-xs text-secondary tabular-nums">
            Step {phase === "how" ? "1" : "2"} of 2
          </span>
          <MusicToggle compact />
        </div>
      </header>

      <div className="mt-4 flex shrink-0 items-center gap-3.5">
        <LiftBadge lift={lift} size="lg" />
        <div className="min-w-0">
          <p className="font-mono text-xs uppercase tracking-[0.12em] text-accent">
            {phase === "how" ? "How it works" : "Quick example"}
          </p>
          <h1 className="truncate text-2xl font-semibold leading-tight tracking-[-0.02em] text-ink sm:text-[26px]">
            {phase === "how" ? meta.name : title}
          </h1>
        </div>
      </div>

      {phase === "how" ? (
        <div className="flex min-h-0 flex-1 flex-col">
          <div className="flex min-h-0 flex-1 flex-col justify-center py-4">
            <div className="surface-card flex flex-col gap-4 p-5 sm:p-7">
              <p className="text-[16px] leading-[1.6] text-ink sm:text-[17px]">
                {meta.how}
              </p>
              <div className="border-t border-[rgba(157,217,255,0.14)] pt-4">
                <p className="text-[15px] leading-[1.6] text-ice sm:text-[16px]">
                  {meta.talk}
                </p>
              </div>
            </div>
          </div>

          <div className="flex shrink-0 flex-col gap-2">
            <button
              type="button"
              className="btn-primary min-h-12 w-full text-base sm:min-h-[52px]"
              onClick={() => setPhase("example")}
            >
              Next: Quick example
            </button>
            <button
              type="button"
              className="min-h-10 w-full text-center text-sm text-secondary transition-colors hover:text-ink"
              onClick={() => {
                saveSkipIntro();
                setPhase("example");
              }}
            >
              Skip this intro next time
            </button>
          </div>
        </div>
      ) : (
        <div className="flex min-h-0 flex-1 flex-col">
          <div className="flex min-h-0 flex-1 flex-col justify-center py-4">
            <div className="surface-card p-5 sm:p-7">
              <p className="font-mono text-xs uppercase tracking-[0.12em] text-secondary">
                What a rep looks like
              </p>
              <p className="mt-3 text-[16px] leading-[1.6] text-ink sm:text-[17px]">
                {example}
              </p>
            </div>
          </div>

          <div className="shrink-0">
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-secondary">
              Session length
            </p>
            <div className="mt-2 grid grid-cols-3 gap-2">
              {([3, 5, 10] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => {
                    setBound(m);
                    saveBound(lift, m);
                  }}
                  className={`min-h-12 font-mono text-[15px] font-medium tabular-nums ${
                    bound === m ? "pill-active" : "pill"
                  }`}
                >
                  {m} min
                </button>
              ))}
            </div>

            <button
              type="button"
              className="btn-primary mt-3 min-h-[52px] w-full text-base sm:mt-4"
              onClick={() => {
                saveBound(lift, bound);
                setPhase("count");
                setCount(3);
              }}
            >
              Start drill
            </button>
          </div>
        </div>
      )}
    </Screen>
  );
}
