"use client";

import Link from "next/link";
import { MusicToggle } from "@/components/MusicToggle";
import { Screen } from "@/components/Screen";
import { useEffect, useMemo, useState } from "react";
import { useGym } from "@/components/GymProvider";
import { weekStats } from "@/lib/storage";
import { withBase } from "@/lib/paths";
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
      <div className="flex shrink-0 items-center justify-between">
        <Link
          href={withBase("/")}
          className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted"
        >
          ← Floor
        </Link>
        <MusicToggle compact />
      </div>
      <h1 className="mt-1 shrink-0 font-display text-4xl leading-none">Training log</h1>
      <p className="mt-1 shrink-0 text-xs text-muted">This week. Private. On this device.</p>
      <div className="mt-2 grid shrink-0 grid-cols-2 gap-2">
        <div className="card-neon rounded-2xl p-3">
          <div className="font-display text-4xl leading-none text-amber">
            {ready ? stats.minutes : 0}
          </div>
          <div className="text-[10px] uppercase tracking-[0.14em] text-muted">
            Unassisted min
          </div>
        </div>
        <div className="card-neon rounded-2xl p-3">
          <div className="font-display text-4xl leading-none text-plasma">
            {ready ? stats.count : 0}
          </div>
          <div className="text-[10px] uppercase tracking-[0.14em] text-muted">
            Sessions
          </div>
        </div>
      </div>
      <h2 className="mt-3 shrink-0 font-display text-2xl leading-none">Muscle balance</h2>
      <div className="mt-1 shrink-0 space-y-1.5">
        {ORDER.map((id) => (
          <div key={id}>
            <div className="flex justify-between text-[10px] uppercase tracking-wider text-muted">
              <span>{LIFT_META[id].name}</span>
              <span>{stats.byLift[id]}m</span>
            </div>
            <div className="mt-0.5 h-1.5 overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-gradient-to-r from-plasma to-amber"
                style={{ width: `${(stats.byLift[id] / max) * 100}%` }}
              />
            </div>
          </div>
        ))}
      </div>
      <h2 className="mt-3 shrink-0 font-display text-2xl leading-none">Recent</h2>
      <div className="mt-1 flex min-h-0 flex-1 flex-col">
        {session ? (
          <div className="card-neon flex min-h-0 flex-1 flex-col justify-center rounded-2xl px-3 py-3">
            <div className="flex items-baseline justify-between gap-2">
              <span className="font-display text-2xl leading-none">{session.title}</span>
              <span className="font-mono text-[11px] text-plasma">{session.durationMin}m</span>
            </div>
            <div className="mt-2 text-xs text-muted">
              {LIFT_META[session.lift].muscle} · {RPE_LABELS[session.rpe]} · {session.kind}
            </div>
            <div className="mt-1 text-[11px] text-white/50">
              {new Date(session.at).toLocaleString()}
            </div>
          </div>
        ) : (
          <div className="flex flex-1 items-center justify-center text-sm text-muted">
            {ready ? "No reps yet. Hit the floor." : "Loading…"}
          </div>
        )}
        <div className="mt-2 flex shrink-0 items-center justify-between">
          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-full border border-white/20 disabled:opacity-30"
            disabled={i <= 0}
            onClick={() => setI((n) => Math.max(0, n - 1))}
            aria-label="Previous session"
          >
            ‹
          </button>
          <span className="font-mono text-[11px] text-muted">
            {sessions.length === 0 ? "0 / 0" : `${i + 1} / ${sessions.length}`}
          </span>
          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-full border border-white/20 disabled:opacity-30"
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
