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
import { withBase } from "@/lib/paths";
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
      <div className="mt-1 flex min-h-0 flex-1 flex-col overflow-hidden">{children}</div>
      <div className="mt-1 shrink-0">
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
      {stage === "work" && (
        <button
          type="button"
          className="btn-solar mt-2 min-h-11 w-full shrink-0 rounded-full font-display text-xl"
          onClick={() => {
            voice.stopAndFinalize();
            onCommit();
          }}
        >
          Commit set
        </button>
      )}
      {stage === "review" && !celebrate && (
        <button
          type="button"
          className="btn-solar mt-2 min-h-11 w-full shrink-0 rounded-full font-display text-xl"
          onClick={() => setCelebrate(true)}
        >
          Rate the set
        </button>
      )}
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
            router.push(withBase("/"));
          }}
        />
      )}
    </Screen>
  );
}

const DECOMP_STEPS = ["Parts", "Limits", "What could go wrong"] as const;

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
      kicker={`Decomp · ${ex.title}`}
      bound={bound}
      lift="decomposition"
      exerciseId={ex.id}
      title={ex.title}
      stage={stage}
      onCommit={() => setStage("review")}
      extraNote={`Parts: ${parts.join("; ")} | Limits: ${limits.join("; ")} | Wrong: ${failures.join("; ")}`}
    >
      <p className="shrink-0 text-sm leading-snug">{ex.prompt}</p>
      {stage === "work" ? (
        <>
          <div className="mt-2 flex shrink-0 gap-1">
            {DECOMP_STEPS.map((label, i) => (
              <button
                key={label}
                type="button"
                onClick={() => {
                  setStep(i);
                  setDraft("");
                }}
                className={`flex-1 rounded-full border px-1 py-1 text-[10px] uppercase tracking-wide ${
                  step === i
                    ? "border-amber text-amber-hot"
                    : "border-white/15 text-muted"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
          <ul className="mt-2 min-h-0 flex-1 space-y-1 overflow-hidden">
            {lists[step].map((it, i) => (
              <li
                key={`${it}-${i}`}
                className="flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-black/30 px-3 py-1.5 text-sm"
              >
                <span className="truncate">{it}</span>
                <button
                  type="button"
                  className="text-muted"
                  onClick={() => setters[step]((a) => a.filter((_, j) => j !== i))}
                  aria-label="Remove"
                >
                  ×
                </button>
              </li>
            ))}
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
              className="min-h-10 flex-1 rounded-xl border border-white/15 bg-black/40 px-3 text-sm outline-none focus:border-plasma"
              placeholder={`Add ${DECOMP_STEPS[step].toLowerCase()}`}
            />
            <button type="submit" className="rounded-xl border border-amber px-3 text-amber">
              Add
            </button>
          </form>
        </>
      ) : (
        <div className="mt-2 min-h-0 flex-1 overflow-hidden rounded-2xl border border-plasma/30 p-3">
          <p className="font-display text-xl text-plasma">Quick check</p>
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
    <div className="mt-1">
      <h4 className="text-[11px] uppercase tracking-wider text-amber">{title}</h4>
      <p className="text-xs leading-snug text-white/80">{items.slice(0, 3).join(" · ")}</p>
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
      kicker={`Rebuild · ${ex.title}`}
      bound={bound}
      lift="rebuild"
      exerciseId={ex.id}
      title={ex.title}
      stage={stage}
      onCommit={() => setStage("review")}
      extraNote={slate}
    >
      <p className="shrink-0 text-sm leading-snug">{ex.prompt}</p>
      {stage === "work" ? (
        <textarea
          value={slate}
          onChange={(e) => setSlate(e.target.value)}
          placeholder="Notes if you want them. Talking is the lift."
          className="mt-2 min-h-0 w-full flex-1 resize-none rounded-2xl border border-amber/30 bg-black/50 p-3 font-mono text-sm outline-none focus:border-amber"
        />
      ) : (
        <>
          <div className="mt-2 flex shrink-0 gap-1">
            <button
              type="button"
              onClick={() => setPane("yours")}
              className={`flex-1 rounded-full border py-1 text-[11px] uppercase ${
                pane === "yours" ? "border-amber text-amber" : "border-white/15 text-muted"
              }`}
            >
              Yours
            </button>
            <button
              type="button"
              onClick={() => setPane("ref")}
              className={`flex-1 rounded-full border py-1 text-[11px] uppercase ${
                pane === "ref" ? "border-plasma text-plasma" : "border-white/15 text-muted"
              }`}
            >
              Reference
            </button>
          </div>
          <div className="mt-2 min-h-0 flex-1 overflow-hidden rounded-2xl border border-white/10 p-3">
            {pane === "yours" ? (
              <p className="text-sm leading-snug text-white/80">{slate || "(you talked it through)"}</p>
            ) : (
              <ul className="space-y-2 text-sm leading-snug text-white/85">
                {ex.reference.map((b) => (
                  <li key={b}>· {b}</li>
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
      kicker={`Fermi · ${ex.title}`}
      bound={bound}
      lift="fermi"
      exerciseId={ex.id}
      title={ex.title}
      stage={stage}
      onCommit={() => setStage("review")}
      extraNote={`${s1} | ${s2} | ${s3} | ${low} / ${best} / ${high} ${ex.unit}`}
      deltaLine={ex.benchmarkLabel}
    >
      <p className="shrink-0 text-sm leading-snug">{ex.quantity}</p>
      {stage === "work" ? (
        <>
          <div className="mt-2 grid min-h-0 flex-1 grid-rows-3 gap-1.5">
            {(
              [
                ["1", s1, setS1],
                ["2", s2, setS2],
                ["3", s3, setS3],
              ] as const
            ).map(([n, val, set]) => (
              <label key={n} className="flex min-h-0 flex-col text-[10px] uppercase tracking-wider text-muted">
                Step {n}
                <input
                  value={val}
                  onChange={(e) => set(e.target.value)}
                  className="mt-0.5 min-h-9 w-full rounded-xl border border-white/15 bg-black/50 px-2 py-1 font-mono text-sm text-white outline-none focus:border-plasma"
                />
              </label>
            ))}
          </div>
          <div className="mt-2 grid shrink-0 grid-cols-3 gap-2">
            {(
              [
                ["Low", low, setLow],
                ["Best", best, setBest],
                ["High", high, setHigh],
              ] as const
            ).map(([label, val, set]) => (
              <label key={label} className="text-[10px] uppercase tracking-wider text-muted">
                {label}
                <input
                  value={val}
                  onChange={(e) => set(e.target.value)}
                  className="mt-0.5 w-full rounded-xl border border-amber/40 bg-black/50 px-2 py-1.5 font-mono text-sm text-amber outline-none"
                />
              </label>
            ))}
          </div>
        </>
      ) : (
        <div className="mt-2 min-h-0 flex-1 overflow-hidden rounded-2xl border border-plasma/30 p-3">
          <p className="font-display text-2xl leading-none text-plasma">{ex.benchmarkLabel}</p>
          <ul className="mt-2 space-y-1 text-sm leading-snug text-white/80">
            {ex.chain.map((c) => (
              <li key={c}>· {c}</li>
            ))}
          </ul>
        </div>
      )}
    </Shell>
  );
}
