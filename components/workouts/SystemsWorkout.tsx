"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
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
    <div className="mx-auto min-h-dvh max-w-lg pb-8">
      <WorkoutHeader
        kicker={`Systems tracing · ${ex.title}`}
        remainingMs={remaining}
        quiet={quiet}
        onToggleQuiet={() => {
          const next = !quiet;
          setQuiet(next);
          saveQuiet(next);
        }}
      />
      <p className="px-4 pt-2 text-center text-sm text-muted">{ex.brief}</p>
      <ul className="mt-2 space-y-1 px-6 text-xs text-white/70">
        {ex.rules.map((r) => (
          <li key={r}>· {r}</li>
        ))}
      </ul>
      <p className="mt-3 text-center font-mono text-[11px] uppercase tracking-[0.2em] text-plasma">
        {phase === "trace"
          ? "Predict t+2"
          : phase === "run"
            ? `Run t=${tick}`
            : "Inspect"}
      </p>
      <SystemsBoard
        ex={ex}
        state={frames[phase === "trace" ? 0 : tick]}
        predict={predict}
        onPredict={(id, value) =>
          setPredict((p) => ({ ...p, [id]: Number.isFinite(value) ? value : 0 }))
        }
        locked={phase !== "trace"}
        highlight={phase === "run" && tick === 2 ? actualT2 : undefined}
      />
      {phase === "run" && tick === 2 && (
        <div className="mx-4 mt-2 overflow-hidden rounded-2xl border border-white/10">
          <table className="w-full text-left text-xs">
            <thead className="bg-white/5 font-mono uppercase tracking-wider text-muted">
              <tr>
                <th className="px-3 py-2">Node</th>
                <th>Yours</th>
                <th>Run</th>
              </tr>
            </thead>
            <tbody>
              {ex.predict.map((id) => (
                <tr key={id} className="border-t border-white/10">
                  <td className="px-3 py-2">{ex.nodes.find((n) => n.id === id)?.label}</td>
                  <td className="font-mono">{predict[id]}</td>
                  <td
                    className={`font-mono ${
                      predict[id] === actualT2[id] ? "text-ok" : "text-amber"
                    }`}
                  >
                    {actualT2[id]}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <div className="mt-2">
        <VoiceOrb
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
      {voice.replayUrl && phase !== "trace" && (
        <audio className="mx-auto mt-2 block w-[90%]" src={voice.replayUrl} controls />
      )}
      {phase === "trace" ? (
        <button
          type="button"
          className="btn-solar mx-4 mt-4 min-h-14 w-[calc(100%-2rem)] rounded-full font-display text-2xl tracking-wide"
          onClick={() => {
            setPhase("run");
            setTick(0);
          }}
        >
          Lock and run simulation
        </button>
      ) : (
        <button
          type="button"
          className="btn-solar mx-4 mt-4 min-h-14 w-[calc(100%-2rem)] rounded-full font-display text-2xl tracking-wide"
          disabled={tick < 2}
          onClick={() => {
            voice.stopAndFinalize();
            setPhase("done");
          }}
        >
          Commit set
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
    </div>
  );
}

function formatElapsed(ms: number) {
  const s = Math.max(1, Math.round(ms / 1000));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
}
