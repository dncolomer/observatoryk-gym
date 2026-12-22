"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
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
    <div className="mx-auto min-h-dvh max-w-lg pb-8">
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
      {children}
      <div className="mt-3">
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
      {voice.replayUrl && (
        <audio className="mx-auto mt-2 block w-[90%]" src={voice.replayUrl} controls />
      )}
      {stage === "work" && (
        <button
          type="button"
          className="btn-solar mx-4 mt-4 min-h-14 w-[calc(100%-2rem)] rounded-full font-display text-2xl"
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
          className="btn-solar mx-4 mt-4 min-h-14 w-[calc(100%-2rem)] rounded-full font-display text-2xl"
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
    </div>
  );
}

function ChipEditor({
  label,
  items,
  onAdd,
  onRemove,
}: {
  label: string;
  items: string[];
  onAdd: (v: string) => void;
  onRemove: (i: number) => void;
}) {
  const [draft, setDraft] = useState("");
  return (
    <section className="px-4">
      <h3 className="font-display text-2xl tracking-wide text-plasma">{label}</h3>
      <ul className="mt-1 space-y-1">
        {items.map((it, i) => (
          <li
            key={`${it}-${i}`}
            className="flex items-start justify-between gap-2 rounded-xl border border-white/10 bg-black/30 px-3 py-2 text-sm"
          >
            <span>{it}</span>
            <button
              type="button"
              className="text-muted"
              onClick={() => onRemove(i)}
              aria-label="Remove"
            >
              ×
            </button>
          </li>
        ))}
      </ul>
      <form
        className="mt-2 flex gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          const v = draft.trim();
          if (!v) return;
          onAdd(v);
          setDraft("");
        }}
      >
        <input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          className="min-h-11 flex-1 rounded-xl border border-white/15 bg-black/40 px-3 outline-none focus:border-plasma"
          placeholder={`Add ${label.toLowerCase()}`}
        />
        <button
          type="submit"
          className="rounded-xl border border-amber px-3 text-amber"
        >
          Add
        </button>
      </form>
    </section>
  );
}

export function DecompositionWorkout({
  ex,
  bound,
}: {
  ex: DecompExercise;
  bound: BoundMinutes;
}) {
  const [parts, setParts] = useState<string[]>([]);
  const [constraints, setConstraints] = useState<string[]>([]);
  const [failures, setFailures] = useState<string[]>([]);
  const [stage, setStage] = useState<"work" | "review" | "celebrate">("work");
  const [showRef, setShowRef] = useState(false);

  return (
    <Shell
      kicker={`Decomposition · ${ex.title}`}
      bound={bound}
      lift="decomposition"
      exerciseId={ex.id}
      title={ex.title}
      stage={stage}
      onCommit={() => {
        setStage("review");
        setShowRef(true);
      }}
      extraNote={`Parts: ${parts.join("; ")} | Constraints: ${constraints.join("; ")} | Failures: ${failures.join("; ")}`}
    >
      <p className="px-4 pt-2 text-sm text-muted">{ex.setting}</p>
      <p className="px-4 pt-2 text-[15px] leading-relaxed">{ex.prompt}</p>
      <p className="px-4 pt-1 text-xs text-plasma">{ex.hint}</p>
      <div className="mt-4 space-y-5">
        <ChipEditor
          label="Parts"
          items={parts}
          onAdd={(v) => setParts((a) => [...a, v])}
          onRemove={(i) => setParts((a) => a.filter((_, j) => j !== i))}
        />
        <ChipEditor
          label="Constraints"
          items={constraints}
          onAdd={(v) => setConstraints((a) => [...a, v])}
          onRemove={(i) => setConstraints((a) => a.filter((_, j) => j !== i))}
        />
        <ChipEditor
          label="Failure modes"
          items={failures}
          onAdd={(v) => setFailures((a) => [...a, v])}
          onRemove={(i) => setFailures((a) => a.filter((_, j) => j !== i))}
        />
      </div>
      {stage !== "work" && (
        <div className="px-4 pt-4">
          <button
            type="button"
            className="text-sm text-amber underline"
            onClick={() => setShowRef((s) => !s)}
          >
            {showRef ? "Hide reference" : "Toggle reference breakdown"}
          </button>
          {showRef && (
            <div className="mt-3 space-y-3 rounded-2xl border border-white/10 p-3 text-sm">
              <RefList title="Parts" items={ex.reference.parts} />
              <RefList title="Constraints" items={ex.reference.constraints} />
              <RefList title="Failure modes" items={ex.reference.failures} />
            </div>
          )}
        </div>
      )}
    </Shell>
  );
}

function RefList({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h4 className="font-display text-xl text-plasma">{title}</h4>
      <ul className="mt-1 list-disc space-y-1 pl-4 text-white/80">
        {items.map((it) => (
          <li key={it}>{it}</li>
        ))}
      </ul>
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

  return (
    <Shell
      kicker={`First principles · ${ex.title}`}
      bound={bound}
      lift="rebuild"
      exerciseId={ex.id}
      title={ex.title}
      stage={stage}
      onCommit={() => setStage("review")}
      extraNote={slate}
    >
      <p className="px-4 pt-2 text-sm text-muted">{ex.setting}</p>
      <p className="px-4 pt-2 text-[15px] leading-relaxed">{ex.prompt}</p>
      <ul className="mt-2 space-y-1 px-6 text-xs text-white/70">
        {ex.constraints.map((c) => (
          <li key={c}>· {c}</li>
        ))}
      </ul>
      <div className="px-4 pt-3">
        <textarea
          value={slate}
          onChange={(e) => setSlate(e.target.value)}
          rows={10}
          placeholder="Blank slate. Rebuild the mechanism."
          className="w-full rounded-2xl border border-amber/30 bg-black/50 p-3 font-mono text-sm outline-none focus:border-amber"
        />
      </div>
      {stage !== "work" && (
        <div className="grid gap-3 px-4 pt-4 sm:grid-cols-2">
          <article className="rounded-2xl border border-white/10 p-3">
            <h3 className="font-display text-xl text-amber">Yours</h3>
            <p className="mt-2 whitespace-pre-wrap text-sm text-white/80">
              {slate || "(empty slate)"}
            </p>
          </article>
          <article className="rounded-2xl border border-plasma/30 p-3">
            <h3 className="font-display text-xl text-plasma">Reference</h3>
            <p className="mt-2 text-sm leading-relaxed text-white/80">{ex.reference}</p>
          </article>
        </div>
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
  const [chain, setChain] = useState("");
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
      extraNote={`${chain} | ${low} / ${best} / ${high} ${ex.unit}`}
      deltaLine={`Benchmark ~ 10^${ex.benchmarkLog10}`}
    >
      <p className="px-4 pt-2 text-sm text-muted">{ex.setting}</p>
      <p className="px-4 pt-2 text-[15px] leading-relaxed">{ex.quantity}</p>
      <p className="px-4 pt-1 text-xs text-plasma">{ex.notes}</p>
      <div className="px-4 pt-3">
        <textarea
          value={chain}
          onChange={(e) => setChain(e.target.value)}
          rows={6}
          placeholder="Write the factors out loud, then land them here."
          className="w-full rounded-2xl border border-white/15 bg-black/50 p-3 font-mono text-sm outline-none focus:border-plasma"
        />
      </div>
      <div className="mt-3 grid grid-cols-3 gap-2 px-4">
        {(
          [
            ["Low", low, setLow],
            ["Best", best, setBest],
            ["High", high, setHigh],
          ] as const
        ).map(([label, val, set]) => (
          <label key={label} className="text-xs uppercase tracking-wider text-muted">
            {label}
            <input
              value={val}
              onChange={(e) => set(e.target.value)}
              className="mt-1 w-full rounded-xl border border-amber/40 bg-black/50 px-2 py-2 font-mono text-amber outline-none"
            />
          </label>
        ))}
      </div>
      <p className="px-4 pt-1 text-[11px] text-muted">Unit: {ex.unit}</p>
      {stage !== "work" && (
        <div className="mx-4 mt-4 rounded-2xl border border-plasma/30 p-3">
          <p className="font-display text-2xl text-plasma">{ex.benchmarkLabel}</p>
          <ul className="mt-2 list-disc space-y-1 pl-4 text-sm text-white/80">
            {ex.chain.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </div>
      )}
    </Shell>
  );
}
