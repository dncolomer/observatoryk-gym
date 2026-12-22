"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useGym } from "@/components/GymProvider";
import { weekStats } from "@/lib/storage";
import { withBasePath } from "@/lib/paths";
import { LIFT_META, RPE_LABELS } from "@/lib/types";

export function LogSheet({ onClose }: { onClose: () => void }) {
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
        : { minutes: 0, count: 0, byLift: { systems: 0, decomposition: 0, rebuild: 0, fermi: 0 }, week: [] },
    [store.sessions, now],
  );
  const sessions = store.sessions;
  const session = sessions[i];

  return (
    <div className="absolute inset-0 z-40 flex flex-col justify-end bg-[#04080f]/70">
      <button type="button" className="h-16 shrink-0" aria-label="Dismiss log" onClick={onClose} />
      <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-t-3xl border-t border-[rgba(124,200,255,0.28)] bg-[#070e18] px-5 pb-[max(1rem,env(safe-area-inset-bottom))] pt-4">
        <div className="flex shrink-0 items-center justify-between">
          <p className="text-lg font-bold text-[#f2f7ff]">Log</p>
          <button type="button" className="grid h-11 w-11 place-items-center text-xl" onClick={onClose}>
            ×
          </button>
        </div>
        <p className="text-sm text-muted">{ready ? stats.minutes : 0} min this week · {ready ? stats.count : 0} sessions</p>

        <div className="mt-4 flex min-h-0 flex-1 flex-col justify-center">
          {session ? (
            <div className="panel rounded-none px-4 py-4">
              <p className="text-lg font-semibold text-text">{session.title}</p>
              <p className="mt-1 text-sm text-muted">
                {LIFT_META[session.lift].name} · {RPE_LABELS[session.rpe]} · {session.durationMin}m
              </p>
            </div>
          ) : (
            <p className="text-sm text-muted">No reps yet. Start a drill.</p>
          )}
        </div>

        <div className="mt-3 flex shrink-0 items-center justify-between">
          <button
            type="button"
            className="grid h-12 w-12 place-items-center rounded-none text-lg disabled:opacity-30"
            disabled={i <= 0}
            onClick={() => setI((n) => Math.max(0, n - 1))}
          >
            ‹
          </button>
          <span className="font-mono text-xs text-muted">
            {sessions.length === 0 ? "0 / 0" : `${i + 1} / ${sessions.length}`}
          </span>
          <button
            type="button"
            className="grid h-12 w-12 place-items-center rounded-none text-lg disabled:opacity-30"
            disabled={i >= sessions.length - 1}
            onClick={() => setI((n) => Math.min(sessions.length - 1, n + 1))}
          >
            ›
          </button>
        </div>
        <Link
          href={withBasePath("/settings")}
          className="mt-2 flex h-12 items-center justify-center text-sm text-muted"
        >
          Settings
        </Link>
      </div>
    </div>
  );
}
