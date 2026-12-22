"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Screen } from "@/components/Screen";
import { SetComplete } from "@/components/SetComplete";
import { TranscriptPane, WorkoutHeader } from "@/components/WorkoutChrome";
import { VoiceOrb } from "@/components/VoiceOrb";
import { useGym } from "@/components/GymProvider";
import type { DecompExercise } from "@/lib/exercises/decomposition";
import type { FermiExercise } from "@/lib/exercises/fermi";
import type { RebuildExercise } from "@/lib/exercises/rebuild";
import { withBasePath } from "@/lib/paths";
import { gymAudio } from "@/lib/audio";
import { loadQuiet, loggedMinutes, saveQuiet } from "@/lib/session";
import { useThinkOutLoud } from "@/lib/useThinkOutLoud";
import type { BoundMinutes, LiftId, Rpe } from "@/lib/types";

function useBoundClock(bound: BoundMinutes, stopped: boolean) {
  const [remaining, setRemaining] = useState(bound * 60 * 1000);
  const [started] = useState(() => Date.now());
  useEffect(() => {
    if (stopped) return;
    const id = window.setInterval(() => {
      setRemaining((r) => Math.max(0, r - 250));
    }, 250);
    return () => window.clearInterval(id);
  }, [stopped]);
  return { remaining, started };
}

function finishLabel(started: number) {
  const s = Math.max(1, Math.round((Date.now() - started) / 1000));
  return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
}

function Shell({
  kicker,
  bound,
  children,
  lift,
  exerciseId,
  title,
  stage,
  onCommit,
  extraNote,
  deltaLine,
}: {
  kicker: string;
  bound: BoundMinutes;
  children: React.ReactNode;
  lift: LiftId;
  exerciseId: string;
  title: string;
  stage: "work" | "review" | "celebrate";
  onCommit: () => void;
  extraNote?: string;
  deltaLine?: string;
}) {
  const router = useRouter();
  const { log } = useGym();
  const [quiet, setQuiet] = useState(false);
  const [celebrate, setCelebrate] = useState(false);
  const clock = useBoundClock(bound, stage !== "work");
  const voice = useThinkOutLoud({ active: stage === "work", quiet });

  useEffect(() => {
    setQuiet(loadQuiet());
    void gymAudio.cue("start");
  }, []);

  return (
    <Screen>
      <WorkoutHeader
        kicker={kicker}
        remainingMs={clock.remaining}
        quiet={quiet}
        onToggleQuiet={() => {
          const next = !quiet;
          setQuiet(next);
          saveQuiet(next);
        }}
      />
      <div className="mt-2 flex min-h-0 flex-1 flex-col overflow-hidden">{children}</div>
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
        {stage === "work" && (
          <button
            type="button"
            className="btn-primary min-h-12 w-full rounded-xl text-base"
            onClick={() => {
              voice.stopAndFinalize();
              onCommit();
            }}
          >
            Finish set
          </button>
        )}
        {stage === "review" && !celebrate && (
          <button
            type="button"
            className="btn-primary min-h-12 w-full rounded-xl text-base"
            onClick={() => setCelebrate(true)}
          >
            Rate this set
          </button>
        )}
      </div>
      {(stage === "celebrate" || celebrate) && (
        <SetComplete
          elapsedLabel={finishLabel(clock.started)}
          voicePct={quiet ? null : voice.voiceActiveRatio}
          deltaLine={deltaLine}
          onRpe={(rpe: Rpe) => {
            const durationMin = loggedMinutes(clock.started);
            log({
              id: crypto.randomUUID(),
              at: new Date().toISOString(),
              lift,
              exerciseId,
              title,
              durationMin,
              rpe,
              kind: "in-app",
              note: [voice.transcript, extraNote].filter(Boolean).join("\n\n") || undefined,
            });
            router.push(withBasePath("/"));
          }}
        />
      )}
    </Screen>
  );
}

const DECOMP_STEPS = ["Parts", "Limits", "Risks"] as const;

export function DecompositionWorkout({
  ex,
  bound,
}: {
  ex: DecompExercise;
  bound: BoundMinutes;
}) {
  const [parts, setParts] = useState<string[]>([]);
  const [limits, setLimits] = useState<string[]>([]);
  const [failures, setFailures] = useState<string[]>([]);
  const [step, setStep] = useState(0);
  const [stage, setStage] = useState<"work" | "review" | "celebrate">("work");
  const lists = [parts, limits, failures];
  const setters = [setParts, setLimits, setFailures];
  const [draft, setDraft] = useState("");

  const add = () => {
    const v = draft.trim();
    if (!v) return;
    setters[step]((a) => (a.length >= 4 ? a : [...a, v]));
    setDraft("");
  };

  return (
    <Shell
      kicker={`Decomposition · ${ex.title}`}
      bound={bound}
      lift="decomposition"
      exerciseId={ex.id}
      title={ex.title}
      stage={stage}
      onCommit={() => setStage("review")}
      extraNote={`Parts: ${parts.join("; ")} | Limits: ${limits.join("; ")} | Risks: ${failures.join("; ")}`}
    >
      <p className="shrink-0 text-lg font-semibold leading-snug text-text sm:text-[21px]">
        {ex.prompt}
      </p>
      {stage === "work" ? (
        <>
          <div className="mt-2.5 flex shrink-0 gap-2">
            {DECOMP_STEPS.map((label, i) => (
              <button
                key={label}
                type="button"
                onClick={() => {
                  setStep(i);
                  setDraft("");
                }}
                className={`min-h-10 flex-1 rounded-xl text-sm font-medium ${
                  step === i ? "pill-on" : "pill"
                }`}
              >
                {label} {lists[i].length > 0 ? `(${lists[i].length})` : ""}
              </button>
            ))}
          </div>
          <ul className="mt-2.5 min-h-0 flex-1 space-y-1.5 overflow-hidden">
            {lists[step].length === 0 ? (
              <li className="flex h-full items-center justify-center rounded-xl border border-dashed border-[rgba(124,200,255,0.18)] px-4 text-center text-sm text-muted">
                Add up to 4 quick items for {DECOMP_STEPS[step].toLowerCase()}.
              </li>
            ) : (
              lists[step].map((it, i) => (
                <li
                  key={`${it}-${i}`}
                  className="panel flex items-center justify-between gap-2 rounded-xl px-3.5 py-2 text-sm text-text"
                >
                  <span className="truncate">{it}</span>
                  <button
                    type="button"
                    className="px-1 text-base text-muted hover:text-text"
                    onClick={() => setters[step]((a) => a.filter((_, j) => j !== i))}
                    aria-label="Remove"
                  >
                    ×
                  </button>
                </li>
              ))
            )}
          </ul>
          <form
            className="mt-2 flex shrink-0 gap-2"
            onSubmit={(e) => {
              e.preventDefault();
              add();
            }}
          >
            <input
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              className="input-dark min-h-11 flex-1 rounded-xl px-3 text-sm"
              placeholder={`Add ${DECOMP_STEPS[step].toLowerCase()}...`}
            />
            <button type="submit" className="pill-on min-h-11 rounded-xl px-4 text-sm font-semibold">
              Add
            </button>
          </form>
        </>
      ) : (
        <div className="panel mt-2.5 min-h-0 flex-1 overflow-hidden rounded-2xl p-4">
          <p className="text-sm font-semibold uppercase tracking-wider text-accent-light">
            Reference checklist
          </p>
          <RefList title="Parts" items={ex.reference.parts} />
          <RefList title="Limits" items={ex.reference.constraints} />
          <RefList title="What could go wrong" items={ex.reference.failures} />
        </div>
      )}
    </Shell>
  );
}

function RefList({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="mt-2.5">
      <h4 className="text-xs font-semibold uppercase tracking-wider text-muted">{title}</h4>
      <p className="mt-0.5 text-sm leading-snug text-text">{items.slice(0, 3).join(" · ")}</p>
    </div>
  );
}

export function RebuildWorkout({
  ex,
  bound,
}: {
  ex: RebuildExercise;
  bound: BoundMinutes;
}) {
  const [slate, setSlate] = useState("");
  const [stage, setStage] = useState<"work" | "review" | "celebrate">("work");
  const [pane, setPane] = useState<"yours" | "ref">("ref");

  return (
    <Shell
      kicker={`First-Principles · ${ex.title}`}
      bound={bound}
      lift="rebuild"
      exerciseId={ex.id}
      title={ex.title}
      stage={stage}
      onCommit={() => setStage("review")}
      extraNote={slate}
    >
      <p className="shrink-0 text-lg font-semibold leading-snug text-text sm:text-[21px]">
        {ex.prompt}
      </p>
      {stage === "work" ? (
        <textarea
          value={slate}
          onChange={(e) => setSlate(e.target.value)}
          placeholder="Optional scratchpad. Explaining it out loud is the main workout."
          className="input-dark mt-2.5 min-h-0 w-full flex-1 resize-none rounded-2xl p-3.5 text-base leading-relaxed"
        />
      ) : (
        <>
          <div className="mt-2.5 flex shrink-0 gap-2">
            <button
              type="button"
              onClick={() => setPane("yours")}
              className={`min-h-10 flex-1 rounded-xl text-sm font-medium ${
                pane === "yours" ? "pill-on" : "pill"
              }`}
            >
              Your notes
            </button>
            <button
              type="button"
              onClick={() => setPane("ref")}
              className={`min-h-10 flex-1 rounded-xl text-sm font-medium ${
                pane === "ref" ? "pill-on" : "pill"
              }`}
            >
              Key points
            </button>
          </div>
          <div className="panel mt-2.5 min-h-0 flex-1 overflow-hidden rounded-2xl p-4">
            {pane === "yours" ? (
              <p className="text-[15px] leading-relaxed text-text">
                {slate || "You talked this one through out loud."}
              </p>
            ) : (
              <ul className="space-y-2.5 text-[15px] leading-relaxed text-text">
                {ex.reference.map((b) => (
                  <li key={b}>• {b}</li>
                ))}
              </ul>
            )}
          </div>
        </>
      )}
    </Shell>
  );
}

export function FermiWorkout({
  ex,
  bound,
}: {
  ex: FermiExercise;
  bound: BoundMinutes;
}) {
  const [low, setLow] = useState("");
  const [best, setBest] = useState("");
  const [high, setHigh] = useState("");
  const [s1, setS1] = useState("");
  const [s2, setS2] = useState("");
  const [s3, setS3] = useState("");
  const [stage, setStage] = useState<"work" | "review" | "celebrate">("work");

  return (
    <Shell
      kicker={`Fermi Estimation · ${ex.title}`}
      bound={bound}
      lift="fermi"
      exerciseId={ex.id}
      title={ex.title}
      stage={stage}
      onCommit={() => setStage("review")}
      extraNote={`${s1} | ${s2} | ${s3} | ${low} / ${best} / ${high} ${ex.unit}`}
      deltaLine={ex.benchmarkLabel}
    >
      <p className="shrink-0 text-lg font-semibold leading-snug text-text sm:text-[21px]">
        {ex.quantity}
      </p>
      {stage === "work" ? (
        <>
          <div className="mt-2.5 grid min-h-0 flex-1 grid-rows-3 gap-2">
            {(
              [
                ["1", s1, setS1],
                ["2", s2, setS2],
                ["3", s3, setS3],
              ] as const
            ).map(([n, val, set]) => (
              <label key={n} className="flex min-h-0 flex-col justify-center text-xs font-medium text-muted">
                <span>Step {n}</span>
                <input
                  value={val}
                  onChange={(e) => set(e.target.value)}
                  placeholder={`Rough factor ${n}...`}
                  className="input-dark mt-1 min-h-10 w-full rounded-xl px-3 text-sm"
                />
              </label>
            ))}
          </div>
          <div className="mt-2.5 grid shrink-0 grid-cols-3 gap-2">
            {(
              [
                ["Low", low, setLow],
                ["Best", best, setBest],
                ["High", high, setHigh],
              ] as const
            ).map(([label, val, set]) => (
              <label key={label} className="text-xs font-medium text-muted">
                <span>{label}</span>
                <input
                  value={val}
                  onChange={(e) => set(e.target.value)}
                  className="input-dark mt-1 min-h-10 w-full rounded-xl px-2.5 font-mono text-sm font-semibold text-accent-ice"
                />
              </label>
            ))}
          </div>
        </>
      ) : (
        <div className="panel mt-2.5 min-h-0 flex-1 overflow-hidden rounded-2xl p-4">
          <p className="text-lg font-bold text-accent-ice">{ex.benchmarkLabel}</p>
          <ul className="mt-2.5 space-y-2 text-[15px] leading-relaxed text-text">
            {ex.chain.map((c) => (
              <li key={c}>• {c}</li>
            ))}
          </ul>
        </div>
      )}
    </Shell>
  );
}
