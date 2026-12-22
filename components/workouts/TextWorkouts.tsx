"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { SetComplete } from "@/components/SetComplete";
import { WorkoutShell } from "@/components/WorkoutChrome";
import {
  FERMI_LOG_MAX,
  FERMI_LOG_MIN,
  formatGuess,
  guessFromLog,
  LogSlider,
} from "@/components/LogSlider";
import { useGym } from "@/components/GymProvider";
import type { DecompBucket, DecompExercise } from "@/lib/exercises/decomposition";
import type { FermiExercise } from "@/lib/exercises/fermi";
import type { RebuildExercise } from "@/lib/exercises/rebuild";
import { withBasePath } from "@/lib/paths";
import { loggedMinutes } from "@/lib/session";
import { elapsedSeconds, formatElapsed, useWorkoutClock } from "@/lib/useWorkoutClock";
import type { BoundMinutes, LiftId } from "@/lib/types";
import { SignalLost } from "@/components/SignalLost";

function FinishOverlay({
  started,
  talkingPct,
  voiceOn,
  lift,
  exerciseId,
  title,
  extraNote,
  deltaLine,
}: {
  started: number;
  talkingPct: number;
  voiceOn: boolean;
  lift: LiftId;
  exerciseId: string;
  title: string;
  extraNote?: string;
  deltaLine?: string;
}) {
  const router = useRouter();
  const { log, user } = useGym();
  return (
    <SetComplete
      elapsedLabel={formatElapsed(started)}
      talkingPct={voiceOn ? talkingPct : null}
      voiceOn={voiceOn}
      lift={lift}
      title={title}
      deltaLine={deltaLine}
      onDone={() => {
        log({
          id: crypto.randomUUID(),
          at: new Date().toISOString(),
          lift,
          exerciseId,
          title,
          durationMin: loggedMinutes(started),
          durationSeconds: elapsedSeconds(started),
          rpe: 3,
          kind: "in-app",
          note: extraNote,
          thinkingOutLoud: voiceOn,
          talkingPct: voiceOn ? talkingPct : null,
        });
        router.push(withBasePath("/"));
      }}
      onAnalytics={user ? () => router.push(withBasePath("/?stats=1")) : undefined}
    />
  );
}

const BUCKETS: { id: DecompBucket; label: string }[] = [
  { id: "first", label: "First" },
  { id: "next", label: "Next" },
  { id: "skip", label: "Skip" },
];

export function DecompositionWorkout({
  ex,
  bound,
  voiceOn,
}: {
  ex: DecompExercise;
  bound: BoundMinutes;
  voiceOn: boolean;
}) {
  const [sort, setSort] = useState<Record<string, DecompBucket>>({});
  const [cursor, setCursor] = useState(0);
  const [history, setHistory] = useState<string[]>([]);
  const [done, setDone] = useState(false);
  const [failed, setFailed] = useState(false);
  const clock = useWorkoutClock(bound, done || failed, voiceOn, () => setFailed(true));
  const start = useRef({ x: 0, y: 0 });

  const remaining = ex.pieces.filter((p) => !sort[p.id]);
  const card = remaining[0];
  const placed = ex.pieces.length - remaining.length;

  const place = (id: string, bucket: DecompBucket) => {
    setSort((s) => ({ ...s, [id]: bucket }));
    setHistory((h) => [...h, id]);
    setCursor((c) => c + 1);
  };

  const undo = () => {
    const last = history[history.length - 1];
    if (!last) return;
    setHistory((h) => h.slice(0, -1));
    setSort((s) => {
      const n = { ...s };
      delete n[last];
      return n;
    });
    setCursor((c) => Math.max(0, c - 1));
  };

  const counts = {
    first: Object.values(sort).filter((v) => v === "first").length,
    next: Object.values(sort).filter((v) => v === "next").length,
    skip: Object.values(sort).filter((v) => v === "skip").length,
  };

  return (
    <div className="relative h-[var(--gym-h)] max-h-[var(--gym-h)] overflow-hidden">
      <WorkoutShell
        lift="decomposition"
        remainingMs={clock.remaining}
        kicker={ex.title}
        prompt="First · Next · Skip"
        cta="Finish set"
        ctaDisabled={remaining.length > 0}
        onCta={() => {
          clock.voice.stopAndFinalize();
          setDone(true);
        }}
        voiceOn={voiceOn}
        energy={clock.voice.energy}
        talkingPct={clock.voice.talkingPct}
      >
        <div className="flex min-h-0 flex-1 flex-col">
          {card ? (
            <div
              className="flex min-h-0 flex-1 touch-none flex-col items-center justify-center"
              onPointerDown={(e) => {
                start.current = { x: e.clientX, y: e.clientY };
              }}
              onPointerUp={(e) => {
                const dx = e.clientX - start.current.x;
                const dy = e.clientY - start.current.y;
                if (Math.abs(dx) < 48 && Math.abs(dy) < 48) return;
                if (Math.abs(dy) > Math.abs(dx) && dy < -48) place(card.id, "skip");
                else if (dx > 48) place(card.id, "first");
                else if (dx < -48) place(card.id, "next");
              }}
            >
              <div className="mb-2 flex w-full items-center justify-between">
                <p className="text-xs font-medium text-muted">
                  {Math.min(placed + 1, ex.pieces.length)} / {ex.pieces.length}
                </p>
                <button
                  type="button"
                  onClick={undo}
                  disabled={history.length === 0}
                  className="min-h-12 px-3 text-sm font-medium text-accent-light disabled:opacity-30"
                >
                  Undo
                </button>
              </div>
              <div className="flex min-h-0 w-full flex-1 items-stretch">
                <div className="flex w-full flex-1 items-center justify-center rounded-none border border-[rgba(124,200,255,0.32)] bg-surface px-4 text-center shadow-[0_12px_40px_rgba(0,0,0,0.35)]">
                  <p className="text-[22px] font-semibold leading-snug text-[#f2f7ff]">
                    {card.label}
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <div className="grid min-h-0 flex-1 grid-cols-3 gap-2">
              {BUCKETS.map((b) => (
                <div
                  key={b.id}
                  className="flex min-h-0 flex-col overflow-hidden rounded-none border border-[rgba(124,200,255,0.2)] bg-surface p-2"
                >
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-accent-light">
                    {b.label}
                  </p>
                  <ul className="mt-1 space-y-1 overflow-hidden text-[12px] leading-snug text-text">
                    {ex.pieces
                      .filter((p) => sort[p.id] === b.id)
                      .map((p) => (
                        <li key={p.id} className="truncate">
                          {p.label}
                        </li>
                      ))}
                  </ul>
                </div>
              ))}
            </div>
          )}

          <div className="mt-2 grid shrink-0 grid-cols-3 gap-2">
            {BUCKETS.map((b) => (
              <button
                key={b.id}
                type="button"
                disabled={!card}
                onClick={() => card && place(card.id, b.id)}
                className="pill-on flex min-h-12 flex-col items-center justify-center rounded-none text-sm font-semibold disabled:opacity-40"
              >
                {b.label}
                <span className="text-[11px] font-medium text-accent-ice">{counts[b.id]}</span>
              </button>
            ))}
          </div>
        </div>
      </WorkoutShell>
      {failed && <SignalLost onRetry={() => window.location.reload()} />}
      {done && !failed && (
        <FinishOverlay
          started={clock.started}
          talkingPct={clock.voice.talkingPct}
          voiceOn={voiceOn}
          lift="decomposition"
          exerciseId={ex.id}
          title={ex.title}
          extraNote={ex.pieces.map((p) => `${sort[p.id]}: ${p.label}`).join("; ")}
          deltaLine={`${cursor} cards sorted`}
        />
      )}
    </div>
  );
}

export function RebuildWorkout({
  ex,
  bound,
  voiceOn,
}: {
  ex: RebuildExercise;
  bound: BoundMinutes;
  voiceOn: boolean;
}) {
  const [stripped, setStripped] = useState<string[]>([]);
  const [kept, setKept] = useState<string[]>([]);
  const [done, setDone] = useState(false);
  const [failed, setFailed] = useState(false);
  const clock = useWorkoutClock(bound, done || failed, voiceOn, () => setFailed(true));

  const toggleKeep = (item: string) => {
    setKept((k) => {
      if (k.includes(item)) return k.filter((x) => x !== item);
      if (k.length >= 3) return k;
      return [...k, item];
    });
  };

  return (
    <div className="relative h-[var(--gym-h)] max-h-[var(--gym-h)] overflow-hidden">
      <WorkoutShell
        lift="rebuild"
        remainingMs={clock.remaining}
        kicker={ex.title}
        prompt="Strip 4 · Keep 3"
        cta="Lock rebuild"
        ctaDisabled={stripped.length !== 4 || kept.length !== 3}
        onCta={() => {
          clock.voice.stopAndFinalize();
          setDone(true);
        }}
        voiceOn={voiceOn}
        energy={clock.voice.energy}
        talkingPct={clock.voice.talkingPct}
      >
        <div className="flex min-h-0 flex-1 flex-col gap-2">
          <div className="flex min-h-0 flex-[1.1] flex-col overflow-hidden rounded-none border border-[rgba(124,200,255,0.2)] bg-surface p-2.5">
            <p className="shrink-0 text-[11px] font-semibold uppercase tracking-wider text-accent-light">
              Strip habits
            </p>
            <div className="mt-2 flex min-h-0 flex-1 flex-wrap content-stretch gap-2">
              {ex.habits.map((h) => {
                const off = stripped.includes(h);
                return (
                  <button
                    key={h}
                    type="button"
                    onClick={() =>
                      setStripped((s) => (off ? s.filter((x) => x !== h) : [...s, h]))
                    }
                    className={`min-h-12 flex-1 basis-[46%] rounded-none px-3 text-left text-sm font-medium ${
                      off
                        ? "bg-bg-elev text-muted line-through opacity-55"
                        : "pill-on"
                    }`}
                  >
                    {h}
                  </button>
                );
              })}
            </div>
          </div>
          <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-none border border-[rgba(124,200,255,0.2)] bg-surface p-2.5">
            <p className="shrink-0 text-[11px] font-semibold uppercase tracking-wider text-accent-light">
              Keep 3 essentials · {kept.length}/3
            </p>
            <div className="mt-2 flex min-h-0 flex-1 flex-wrap content-stretch gap-2">
              {ex.essentials.map((h) => {
                const on = kept.includes(h);
                return (
                  <button
                    key={h}
                    type="button"
                    onClick={() => toggleKeep(h)}
                    className={`min-h-12 flex-1 basis-[46%] rounded-none px-3 text-left text-sm font-semibold ${
                      on ? "btn-primary" : "pill"
                    }`}
                  >
                    {h}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </WorkoutShell>
      {failed && <SignalLost onRetry={() => window.location.reload()} />}
      {done && !failed && (
        <FinishOverlay
          started={clock.started}
          talkingPct={clock.voice.talkingPct}
          voiceOn={voiceOn}
          lift="rebuild"
          exerciseId={ex.id}
          title={ex.title}
          extraNote={`Kept: ${kept.join(", ")}`}
        />
      )}
    </div>
  );
}

export function FermiWorkout({
  ex,
  bound,
  voiceOn,
}: {
  ex: FermiExercise;
  bound: BoundMinutes;
  voiceOn: boolean;
}) {
  const [log10, setLog10] = useState(4);
  const [locked, setLocked] = useState(false);
  const [done, setDone] = useState(false);
  const [failed, setFailed] = useState(false);
  const clock = useWorkoutClock(bound, done || failed, voiceOn, () => setFailed(true));
  const n = guessFromLog(log10);

  const nudge = (d: number) =>
    setLog10((v) => Math.max(FERMI_LOG_MIN, Math.min(FERMI_LOG_MAX, v + d)));

  return (
    <div className="relative h-[var(--gym-h)] max-h-[var(--gym-h)] overflow-hidden">
      <WorkoutShell
        lift="fermi"
        remainingMs={clock.remaining}
        kicker={ex.title}
        prompt={ex.unit}
        cta={locked ? "Finish set" : "Lock in"}
        onCta={() => {
          if (!locked) {
            setLocked(true);
            return;
          }
          clock.voice.stopAndFinalize();
          setDone(true);
        }}
        voiceOn={voiceOn}
        energy={clock.voice.energy}
        talkingPct={clock.voice.talkingPct}
      >
        <div className="flex min-h-0 flex-1 flex-col items-center justify-center">
          <p className="font-mono text-[52px] font-bold leading-none tabular-nums text-[#f2f7ff]">
            {formatGuess(n)}
          </p>
          {locked ? (
            <p className="mt-2 text-sm font-medium text-accent-ice">{ex.benchmarkLabel}</p>
          ) : null}
          <div className="mt-4 w-full px-1">
            <LogSlider
              log={log10}
              onChange={(v) => {
                if (!locked) setLog10(v);
              }}
              markerLog={locked ? ex.benchmarkLog10 : undefined}
            />
          </div>
          <div className="mt-3 grid w-full grid-cols-4 gap-2">
            {(
              [
                ["÷10", -1],
                ["−", -0.1],
                ["+", 0.1],
                ["×10", 1],
              ] as const
            ).map(([label, d]) => (
              <button
                key={label}
                type="button"
                disabled={locked}
                onClick={() => nudge(d)}
                className="pill-on min-h-12 rounded-none text-base font-semibold disabled:opacity-40"
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </WorkoutShell>
      {failed && <SignalLost onRetry={() => window.location.reload()} />}
      {done && !failed && (
        <FinishOverlay
          started={clock.started}
          talkingPct={clock.voice.talkingPct}
          voiceOn={voiceOn}
          lift="fermi"
          exerciseId={ex.id}
          title={ex.title}
          extraNote={`${formatGuess(n)} ${ex.unit}`}
          deltaLine={ex.benchmarkLabel}
        />
      )}
    </div>
  );
}
