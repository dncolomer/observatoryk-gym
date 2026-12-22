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
    const t = window.setTimeout(() => setNow(new Date()), 0);
    return () => window.clearTimeout(t);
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
      <div className="flex shrink-0 items-center justify-between pb-2">
        <Link
          href={withBasePath("/")}
          className="pill rounded-none px-3 py-1.5 text-xs font-medium"
        >
          ← Back
        </Link>
        <MusicToggle compact />
      </div>

      <h1 className="shrink-0 text-2xl font-bold text-text sm:text-3xl">Training log</h1>
      <p className="mt-0.5 shrink-0 text-sm text-muted">This week on this device.</p>

      <div className="mt-3 grid shrink-0 grid-cols-2 gap-2.5">
        <div className="panel rounded-none p-3.5">
          <div className="font-mono text-3xl font-bold text-accent-ice">
            {ready ? stats.minutes : 0}
          </div>
          <div className="mt-0.5 text-xs text-muted">Unassisted minutes</div>
        </div>
        <div className="panel rounded-none p-3.5">
          <div className="font-mono text-3xl font-bold text-text">
            {ready ? stats.count : 0}
          </div>
          <div className="mt-0.5 text-xs text-muted">Sessions</div>
        </div>
      </div>

      <h2 className="mt-3 shrink-0 text-base font-semibold text-text">Balance</h2>
      <div className="mt-1.5 shrink-0 space-y-2">
        {ORDER.map((id) => (
          <div key={id}>
            <div className="flex justify-between text-xs text-muted">
              <span>{LIFT_META[id].name}</span>
              <span className="font-mono">{stats.byLift[id]}m</span>
            </div>
            <div className="mt-1 h-1.5 overflow-hidden rounded-none bg-surface-2">
              <div
                className="h-full rounded-none bg-accent"
                style={{ width: `${(stats.byLift[id] / max) * 100}%` }}
              />
            </div>
          </div>
        ))}
      </div>

      <h2 className="mt-3 shrink-0 text-base font-semibold text-text">Recent</h2>
      <div className="mt-1.5 flex min-h-0 flex-1 flex-col">
        {session ? (
          <div className="panel flex min-h-0 flex-1 flex-col justify-center rounded-none px-4 py-3">
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-lg font-semibold text-text">{session.title}</span>
              <span className="font-mono text-xs text-accent-light">{session.durationMin}m</span>
            </div>
            <div className="mt-1 text-xs text-muted">
              {LIFT_META[session.lift].name} · {RPE_LABELS[session.rpe]} · {session.kind}
            </div>
            <div className="mt-1 text-xs text-muted/75">
              {new Date(session.at).toLocaleString()}
            </div>
          </div>
        ) : (
          <div className="panel flex flex-1 items-center justify-center rounded-none text-sm text-muted">
            {ready ? "No reps yet. Pick a drill to start." : "Loading..."}
          </div>
        )}
        <div className="mt-2.5 flex shrink-0 items-center justify-between">
          <button
            type="button"
            className="btn-ghost grid h-11 w-11 place-items-center rounded-none text-lg disabled:opacity-35"
            disabled={i <= 0}
            onClick={() => setI((n) => Math.max(0, n - 1))}
            aria-label="Previous session"
          >
            ‹
          </button>
          <span className="font-mono text-xs text-muted">
            {sessions.length === 0 ? "0 / 0" : `${i + 1} / ${sessions.length}`}
          </span>
          <button
            type="button"
            className="btn-ghost grid h-11 w-11 place-items-center rounded-none text-lg disabled:opacity-35"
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
