"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { SetComplete } from "@/components/SetComplete";
import { SignalLost } from "@/components/SignalLost";
import { ThumbStepper } from "@/components/ThumbStepper";
import { WorkoutShell } from "@/components/WorkoutChrome";
import { useGym } from "@/components/GymProvider";
import {
  simulateToT2,
  type SimState,
  type SystemsExercise,
} from "@/lib/exercises/systems";
import { withBasePath } from "@/lib/paths";
import { gymAudio } from "@/lib/audio";
import { loggedMinutes } from "@/lib/session";
import { elapsedSeconds, formatElapsed, useWorkoutClock } from "@/lib/useWorkoutClock";
import type { BoundMinutes } from "@/lib/types";

export function SystemsWorkout({
  ex,
  bound,
  voiceOn,
}: {
  ex: SystemsExercise;
  bound: BoundMinutes;
  voiceOn: boolean;
}) {
  const router = useRouter();
  const { log, user } = useGym();
  const [predict, setPredict] = useState<SimState>(() => {
    const s: SimState = {};
    for (const id of ex.predict) s[id] = ex.initial[id] ?? 0;
    return s;
  });
  const [phase, setPhase] = useState<"trace" | "run" | "done">("trace");
  const [failed, setFailed] = useState(false);
  const [tick, setTick] = useState(0);
  const frames = useMemo(() => simulateToT2(ex), [ex]);
  const clock = useWorkoutClock(bound, phase === "done" || failed, voiceOn, () => setFailed(true));

  useEffect(() => {
    if (phase !== "run") return;
    void gymAudio.cue("step");
    if (tick >= 2) return;
    const id = window.setTimeout(() => setTick((t) => t + 1), 1100);
    return () => window.clearTimeout(id);
  }, [phase, tick]);

  const live = frames[phase === "trace" ? 0 : Math.min(tick, 2)];
  const actualT2 = frames[2];
  const mismatches = ex.predict.filter((id) => predict[id] !== actualT2[id]);
  const scored = phase === "run" && tick >= 2;
  const deltaLine = `${ex.predict.length - mismatches.length} of ${ex.predict.length} matched`;

  return (
    <div className="relative h-[var(--gym-h)] max-h-[var(--gym-h)] overflow-hidden">
      <WorkoutShell
        lift="systems"
        remainingMs={clock.remaining}
        kicker={ex.title}
        prompt={scored ? "Match" : "Guess T+2"}
        cta={phase === "trace" ? "Lock in" : "Finish set"}
        ctaDisabled={phase === "run" && tick < 2}
        onCta={() => {
          if (phase === "trace") {
            setPhase("run");
            setTick(0);
            return;
          }
          clock.voice.stopAndFinalize();
          setPhase("done");
        }}
        voiceOn={voiceOn}
        energy={clock.voice.energy}
        talkingPct={clock.voice.talkingPct}
      >
        <div className="flex min-h-0 flex-1 flex-col gap-2">
          <div className="flex shrink-0 items-center justify-between gap-1 rounded-none border border-sky-300/25 bg-bg-elev px-2 py-2">
            {ex.nodes.map((node, i) => (
              <div key={node.id} className="flex min-w-0 flex-1 items-center">
                <div className="flex min-w-0 flex-1 flex-col items-center">
                  <span className="truncate text-[10px] font-semibold uppercase tracking-wider text-accent-light">
                    {node.label}
                  </span>
                  <span className="font-mono text-lg font-bold tabular-nums text-[#f2f7ff]">
                    {live[node.id] ?? 0}
                  </span>
                </div>
                {i < ex.nodes.length - 1 && (
                  <span className="px-0.5 text-lg font-bold text-accent" aria-hidden>
                    →
                  </span>
                )}
              </div>
            ))}
          </div>

          <div className="flex min-h-0 flex-1 gap-2">
            {ex.nodes.map((node) => {
              const ok = scored ? predict[node.id] === actualT2[node.id] : null;
              return (
                <ThumbStepper
                  key={node.id}
                  label={node.label}
                  value={predict[node.id] ?? 0}
                  min={node.min ?? 0}
                  max={node.max ?? 12}
                  locked={phase !== "trace"}
                  match={ok}
                  onChange={(n) => setPredict((p) => ({ ...p, [node.id]: n }))}
                />
              );
            })}
          </div>
        </div>
      </WorkoutShell>

      {failed && <SignalLost onRetry={() => window.location.reload()} />}

      {phase === "done" && !failed && (
        <SetComplete
          elapsedLabel={formatElapsed(clock.started)}
          talkingPct={voiceOn ? clock.voice.talkingPct : null}
          voiceOn={voiceOn}
          lift="systems"
          title={ex.title}
          deltaLine={deltaLine}
          onDone={() => {
            log({
              id: crypto.randomUUID(),
              at: new Date().toISOString(),
              lift: "systems",
              exerciseId: ex.id,
              title: ex.title,
              durationMin: loggedMinutes(clock.started),
              durationSeconds: elapsedSeconds(clock.started),
              rpe: 3,
              kind: "in-app",
              thinkingOutLoud: voiceOn,
              talkingPct: voiceOn ? clock.voice.talkingPct : null,
            });
            router.push(withBasePath("/"));
          }}
          onAnalytics={
            user ? () => router.push(withBasePath("/?stats=1")) : undefined
          }
        />
      )}
    </div>
  );
}
