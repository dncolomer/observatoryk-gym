"use client";

import Link from "next/link";
import { MusicToggle } from "@/components/MusicToggle";
import { Screen } from "@/components/Screen";
import { useEffect, useMemo, useState } from "react";
import { useGym } from "@/components/GymProvider";
import { weekStats } from "@/lib/storage";
import { withBasePath } from "@/lib/paths";
import { LIFT_META, RPE_LABELS, type LiftId } from "@/lib/types";

const ORDER: LiftId[] = ["systems", "decomposition", "rebuild", "fermi"];

export default function LogPage() {
  const { store, ready } = useGym();
  const [now, setNow] = useState<Date | null>(null);
  const [i, setI] = useState(0);

  useEffect(() => {
    setNow(new Date());
  }, []);

  const stats = useMemo(
    () =>
      now
        ? weekStats(store.sessions, now)
        : {
            minutes: 0,
            count: 0,
            byLift: { systems: 0, decomposition: 0, rebuild: 0, fermi: 0 },
            week: [],
          },
    [store.sessions, now],
  );
  const max = Math.max(1, ...ORDER.map((k) => stats.byLift[k]));
  const sessions = store.sessions;
  const session = sessions[i];

  return (
    <Screen>
      <header className="flex shrink-0 items-center justify-between gap-2">
        <Link
          href={withBasePath("/")}
          className="pill inline-flex min-h-9 items-center gap-1.5 px-3 text-sm font-medium text-secondary hover:text-ink"
        >
          <span aria-hidden="true">←</span>
          <span>Home</span>
        </Link>
        <MusicToggle compact />
      </header>

      <div className="mt-3 shrink-0">
        <h1 className="text-2xl font-semibold leading-tight tracking-[-0.02em] text-ink">
          Training log
        </h1>
        <p className="mt-0.5 text-sm text-secondary">
          This week. Stored privately on this device.
        </p>
      </div>

      <div className="mt-3 grid shrink-0 grid-cols-2 gap-2.5">
        <div className="surface-card p-3.5">
          <div className="font-mono text-3xl font-semibold leading-none text-accent tabular-nums">
            {ready ? stats.minutes : 0}
          </div>
          <div className="mt-1.5 text-xs font-medium text-secondary">
            Unassisted minutes
          </div>
        </div>
        <div className="surface-card p-3.5">
          <div className="font-mono text-3xl font-semibold leading-none text-ice tabular-nums">
            {ready ? stats.count : 0}
          </div>
          <div className="mt-1.5 text-xs font-medium text-secondary">
            Completed reps
          </div>
        </div>
      </div>

      <div className="mt-3 shrink-0">
        <h2 className="font-mono text-xs uppercase tracking-[0.12em] text-secondary">
          Drill balance
        </h2>
        <div className="mt-2 space-y-2">
          {ORDER.map((id) => (
            <div key={id}>
              <div className="flex justify-between text-xs text-secondary">
                <span>{LIFT_META[id].name}</span>
                <span className="font-mono tabular-nums">
                  {stats.byLift[id]}m
                </span>
              </div>
              <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-[rgba(157,217,255,0.12)]">
                <div
                  className="h-full rounded-full bg-accent transition-all"
                  style={{ width: `${(stats.byLift[id] / max) * 100}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-3 flex min-h-0 flex-1 flex-col">
        <h2 className="shrink-0 font-mono text-xs uppercase tracking-[0.12em] text-secondary">
          Recent reps
        </h2>
        {session ? (
          <div className="surface-card mt-2 flex min-h-0 flex-1 flex-col justify-center px-4 py-3">
            <div className="flex items-baseline justify-between gap-2">
              <span className="truncate text-lg font-semibold leading-tight text-ink">
                {session.title}
              </span>
              <span className="shrink-0 font-mono text-sm text-accent tabular-nums">
                {session.durationMin}m
              </span>
            </div>
            <div className="mt-1.5 text-sm text-secondary">
              {LIFT_META[session.lift].shortName} · {RPE_LABELS[session.rpe]} ·{" "}
              {session.kind}
            </div>
            <div className="mt-1 font-mono text-xs text-muted">
              {new Date(session.at).toLocaleString()}
            </div>
          </div>
        ) : (
          <div className="surface-card mt-2 flex min-h-0 flex-1 items-center justify-center px-4 text-center text-sm text-secondary">
            {ready ? "No reps logged yet. Start any drill from Home." : "Loading…"}
          </div>
        )}
        <div className="mt-2.5 flex shrink-0 items-center justify-between">
          <button
            type="button"
            className="btn-secondary grid h-11 w-11 place-items-center text-lg disabled:opacity-35"
            disabled={i <= 0}
            onClick={() => setI((n) => Math.max(0, n - 1))}
            aria-label="Previous session"
          >
            ‹
          </button>
          <span className="font-mono text-xs text-secondary tabular-nums">
            {sessions.length === 0 ? "0 / 0" : `${i + 1} / ${sessions.length}`}
          </span>
          <button
            type="button"
            className="btn-secondary grid h-11 w-11 place-items-center text-lg disabled:opacity-35"
            disabled={i >= sessions.length - 1}
            onClick={() => setI((n) => Math.min(sessions.length - 1, n + 1))}
            aria-label="Next session"
          >
            ›
          </button>
        </div>
      </div>
    </Screen>
  );
}
