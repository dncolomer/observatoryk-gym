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
import { withBasePath } from "@/lib/paths";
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
  const deltaLine = `${ex.predict.length - mismatches.length} of ${ex.predict.length} matched`;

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

      {phase === "trace" && (
        <div className="panel mt-2 shrink-0 rounded-2xl p-3 sm:p-4">
          <p className="text-base font-semibold leading-snug text-text sm:text-lg">
            {ex.brief}
          </p>
          <ul className="mt-1.5 space-y-1 text-xs leading-snug text-muted sm:text-sm">
            {ex.rules.map((r) => (
              <li key={r}>• {r}</li>
            ))}
          </ul>
        </div>
      )}

      <p className="mt-2 shrink-0 text-center font-mono text-xs uppercase tracking-wider text-accent-light">
        {phase === "trace"
          ? "Enter your guess for 2 steps ahead"
          : phase === "run"
            ? `Running step ${tick} of 2`
            : "Done"}
      </p>

      {phase === "run" && tick === 2 ? (
        <div className="panel mt-2 min-h-0 flex-1 overflow-hidden rounded-2xl">
          <table className="w-full text-left text-sm">
            <thead className="bg-surface-2 font-mono text-xs uppercase tracking-wider text-muted">
              <tr>
                <th className="px-4 py-2.5">Station</th>
                <th className="py-2.5">Your guess</th>
                <th className="py-2.5">Actual</th>
              </tr>
            </thead>
            <tbody>
              {ex.predict.map((id) => {
                const ok = predict[id] === actualT2[id];
                return (
                  <tr key={id} className="border-t border-[rgba(124,200,255,0.14)]">
                    <td className="px-4 py-3 font-medium text-text">
                      {ex.nodes.find((n) => n.id === id)?.label}
                    </td>
                    <td className="py-3 font-mono text-muted">{predict[id]}</td>
                    <td
                      className={`py-3 font-mono font-semibold ${
                        ok ? "text-accent-ice" : "text-danger"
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
        <SystemsBoard
          ex={ex}
          state={frames[phase === "trace" ? 0 : tick]}
          predict={predict}
          onPredict={(id, value) =>
            setPredict((p) => ({ ...p, [id]: Number.isFinite(value) ? value : 0 }))
          }
          locked={phase !== "trace"}
          highlight={undefined}
        />
      )}

      <div className="mt-2 flex shrink-0 flex-col gap-2">
        <VoiceOrb
          bands={voice.bands}
          level={voice.level}
          speaking={voice.speaking}
          status={voice.status}
          prompt={voice.prompt}
        />
        <TranscriptPane
          value={voice.transcript}
          onChange={voice.setTranscript}
          quiet={quiet}
        />
        {phase === "trace" ? (
          <button
            type="button"
            className="btn-primary min-h-12 w-full rounded-xl text-base"
            onClick={() => {
              setPhase("run");
              setTick(0);
            }}
          >
            Lock in and run
          </button>
        ) : (
          <button
            type="button"
            className="btn-primary min-h-12 w-full rounded-xl text-base"
            disabled={tick < 2}
            onClick={() => {
              voice.stopAndFinalize();
              setPhase("done");
            }}
          >
            Finish set
          </button>
        )}
      </div>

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
            router.push(withBasePath("/"));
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
