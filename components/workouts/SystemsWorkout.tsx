"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Screen } from "@/components/Screen";
import { SetComplete } from "@/components/SetComplete";
import { SystemsBoard } from "@/components/SystemsBoard";
import { TranscriptPane, WorkoutHeader } from "@/components/WorkoutChrome";
import { VoiceOrb } from "@/components/VoiceOrb";
import { useGym } from "@/components/GymProvider";
import {
  simulateToT2,
  type SimState,
  type SystemsExercise,
} from "@/lib/exercises/systems";
import { withBase } from "@/lib/paths";
import { gymAudio } from "@/lib/audio";
import { loadQuiet, loggedMinutes, saveQuiet } from "@/lib/session";
import { useThinkOutLoud } from "@/lib/useThinkOutLoud";
import type { BoundMinutes, Rpe } from "@/lib/types";

export function SystemsWorkout({
  ex,
  bound,
}: {
  ex: SystemsExercise;
  bound: BoundMinutes;
}) {
  const router = useRouter();
  const { log } = useGym();
  const [quiet, setQuiet] = useState(false);
  const [remaining, setRemaining] = useState(bound * 60 * 1000);
  const [started] = useState(() => Date.now());
  const [predict, setPredict] = useState<SimState>(() => {
    const s: SimState = {};
    for (const id of ex.predict) s[id] = ex.initial[id] ?? 0;
    return s;
  });
  const [phase, setPhase] = useState<"trace" | "run" | "done">("trace");
  const [tick, setTick] = useState(0);
  const frames = useMemo(() => simulateToT2(ex), [ex]);
  const voice = useThinkOutLoud({
    active: phase !== "done",
    quiet,
  });

  useEffect(() => {
    setQuiet(loadQuiet());
    void gymAudio.cue("start");
  }, []);

  useEffect(() => {
    if (phase === "done") return;
    const id = window.setInterval(() => {
      setRemaining((r) => Math.max(0, r - 250));
    }, 250);
    return () => window.clearInterval(id);
  }, [phase]);

  useEffect(() => {
    if (phase !== "run") return;
    void gymAudio.cue("step");
    if (tick >= 2) return;
    const id = window.setTimeout(() => setTick((t) => t + 1), 1100);
    return () => window.clearTimeout(id);
  }, [phase, tick]);

  const actualT2 = frames[2];
  const mismatches = ex.predict.filter((id) => predict[id] !== actualT2[id]);
  const deltaLine = `Model delta: ${mismatches.length}/${ex.predict.length} nodes`;

  return (
    <Screen>
      <WorkoutHeader
        kicker={`Systems Tracing · ${ex.title}`}
        remainingMs={remaining}
        quiet={quiet}
        onToggleQuiet={() => {
          const next = !quiet;
          setQuiet(next);
          saveQuiet(next);
        }}
      />

      <p className="mt-2 shrink-0 text-[19px] font-medium leading-[1.35] text-ink sm:text-[21px]">
        {ex.brief}
      </p>

      {phase === "trace" && (
        <ul className="surface-card mt-2 shrink-0 space-y-1 px-3.5 py-2.5 text-[13px] leading-snug text-secondary sm:text-sm">
          {ex.rules.map((r) => (
            <li key={r} className="flex gap-2">
              <span className="text-accent" aria-hidden="true">
                ·
              </span>
              <span>{r}</span>
            </li>
          ))}
        </ul>
      )}

      {phase === "run" && tick === 2 ? (
        <div className="surface-card mt-2.5 min-h-0 flex-1 overflow-hidden">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-[rgba(157,217,255,0.14)] bg-surface font-mono text-xs uppercase tracking-[0.08em] text-secondary">
              <tr>
                <th className="px-4 py-2.5">Station</th>
                <th className="px-3 py-2.5">Your guess</th>
                <th className="px-4 py-2.5">Actual (t+2)</th>
              </tr>
            </thead>
            <tbody>
              {ex.predict.map((id) => {
                const match = predict[id] === actualT2[id];
                return (
                  <tr
                    key={id}
                    className="border-t border-[rgba(157,217,255,0.1)]"
                  >
                    <td className="px-4 py-3 font-medium text-ink">
                      {ex.nodes.find((n) => n.id === id)?.label}
                    </td>
                    <td className="px-3 py-3 font-mono text-base text-secondary tabular-nums">
                      {predict[id]}
                    </td>
                    <td
                      className={`px-4 py-3 font-mono text-base font-medium tabular-nums ${
                        match ? "text-ice" : "text-danger"
                      }`}
                    >
                      {actualT2[id]}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="mt-2 flex min-h-0 flex-1 flex-col">
          <p className="shrink-0 text-center font-mono text-xs uppercase tracking-[0.12em] text-accent">
            {phase === "trace" ? "Predict step 2" : `Simulating · step ${tick}`}
          </p>
          <SystemsBoard
            ex={ex}
            state={frames[phase === "trace" ? 0 : tick]}
            predict={predict}
            onPredict={(id, value) =>
              setPredict((p) => ({
                ...p,
                [id]: Number.isFinite(value) ? value : 0,
              }))
            }
            locked={phase !== "trace"}
            highlight={undefined}
          />
        </div>
      )}

      <div className="mt-2 shrink-0">
        <VoiceOrb
          compact
          bands={voice.bands}
          level={voice.level}
          speaking={voice.speaking}
          status={voice.status}
          prompt={voice.prompt}
        />
      </div>

      <TranscriptPane
        value={voice.transcript}
        onChange={voice.setTranscript}
        quiet={quiet}
      />

      {phase === "trace" ? (
        <button
          type="button"
          className="btn-primary mt-2.5 min-h-12 w-full shrink-0 text-base"
          onClick={() => {
            setPhase("run");
            setTick(0);
          }}
        >
          Lock in & run
        </button>
      ) : (
        <button
          type="button"
          className="btn-primary mt-2.5 min-h-12 w-full shrink-0 text-base disabled:opacity-40"
          disabled={tick < 2}
          onClick={() => {
            voice.stopAndFinalize();
            setPhase("done");
          }}
        >
          Finish set
        </button>
      )}

      {phase === "done" && (
        <SetComplete
          elapsedLabel={formatElapsed(Date.now() - started)}
          voicePct={quiet ? null : voice.voiceActiveRatio}
          deltaLine={deltaLine}
          onRpe={(rpe: Rpe) => {
            const durationMin = loggedMinutes(started);
            log({
              id: crypto.randomUUID(),
              at: new Date().toISOString(),
              lift: "systems",
              exerciseId: ex.id,
              title: ex.title,
              durationMin,
              rpe,
              kind: "in-app",
              note: voice.transcript || undefined,
            });
            router.push(withBase("/"));
          }}
        />
      )}
    </Screen>
  );
}

function formatElapsed(ms: number) {
  const s = Math.max(1, Math.round(ms / 1000));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
}
