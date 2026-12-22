"use client";

import Link from "next/link";
import { MusicToggle } from "@/components/MusicToggle";
import { useEffect, useMemo, useState } from "react";
import { useGym } from "@/components/GymProvider";
import { weekStats } from "@/lib/storage";
import { withBase } from "@/lib/paths";
import { LIFT_META, RPE_LABELS, type LiftId } from "@/lib/types";

const ORDER: LiftId[] = ["systems", "decomposition", "rebuild", "fermi"];

export default function LogPage() {
  const { store, ready } = useGym();
  const [now, setNow] = useState<Date | null>(null);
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

  return (
    <div className="mx-auto min-h-dvh max-w-lg px-4 py-5">
      <div className="flex items-center justify-between">
        <Link
          href={withBase("/")}
          className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted"
        >
          ← Floor
        </Link>
        <MusicToggle compact />
      </div>
      <h1 className="mt-3 font-display text-5xl">Training log</h1>
      <p className="mt-1 text-sm text-muted">This week. Private. On this device.</p>
      <div className="mt-6 grid grid-cols-2 gap-3">
        <div className="card-neon rounded-2xl p-4">
          <div className="font-display text-5xl text-amber">{ready ? stats.minutes : 0}</div>
          <div className="text-[11px] uppercase tracking-[0.16em] text-muted">
            Unassisted min
          </div>
        </div>
        <div className="card-neon rounded-2xl p-4">
          <div className="font-display text-5xl text-plasma">{ready ? stats.count : 0}</div>
          <div className="text-[11px] uppercase tracking-[0.16em] text-muted">
            Sessions
          </div>
        </div>
      </div>
      <h2 className="mt-8 font-display text-3xl">Muscle balance</h2>
      <div className="mt-3 space-y-3">
        {ORDER.map((id) => (
          <div key={id}>
            <div className="flex justify-between text-xs uppercase tracking-wider text-muted">
              <span>{LIFT_META[id].name}</span>
              <span>{stats.byLift[id]}m</span>
            </div>
            <div className="mt-1 h-2 overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-gradient-to-r from-plasma to-amber"
                style={{ width: `${(stats.byLift[id] / max) * 100}%` }}
              />
            </div>
          </div>
        ))}
      </div>
      <h2 className="mt-8 font-display text-3xl">Recent</h2>
      <ul className="mt-3 space-y-2">
        {store.sessions.slice(0, 30).map((s) => (
          <li key={s.id} className="rounded-2xl border border-white/10 px-3 py-3">
            <div className="flex items-baseline justify-between gap-2">
              <span className="font-display text-xl">{s.title}</span>
              <span className="font-mono text-[11px] text-plasma">{s.durationMin}m</span>
            </div>
            <div className="text-xs text-muted">
              {LIFT_META[s.lift].muscle} · {RPE_LABELS[s.rpe]} · {s.kind} ·{" "}
              {new Date(s.at).toLocaleString()}
            </div>
          </li>
        ))}
        {ready && store.sessions.length === 0 && (
          <li className="text-sm text-muted">No reps yet. Hit the floor.</li>
        )}
      </ul>
    </div>
  );
}
