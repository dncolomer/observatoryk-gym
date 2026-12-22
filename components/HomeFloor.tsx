"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { BayHub } from "@/components/BayHub";
import { LiftArt } from "@/components/LiftArt";
import { MusicToggle } from "@/components/MusicToggle";
import { LogRepModal } from "@/components/LogRepModal";
import { Screen } from "@/components/Screen";
import { useGym } from "@/components/GymProvider";
import { weekStats } from "@/lib/storage";
import { withBasePath } from "@/lib/paths";
import { LIFT_META, type LiftId, type Rpe } from "@/lib/types";

const CARDS: LiftId[] = ["systems", "decomposition", "rebuild", "fermi"];

export function HomeFloor() {
  const { store, log, ready } = useGym();
  const [open, setOpen] = useState(false);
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

  return (
    <Screen>
      <header className="flex shrink-0 items-center justify-between gap-2">
        <h1 className="font-display text-[1.7rem] leading-none text-char">
          Observatory-K <span className="text-muted">/</span> Gym
        </h1>
        <div className="flex items-center gap-1.5">
          <MusicToggle compact />
          <span className="chip px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.12em]">
            Local
          </span>
        </div>
      </header>
      <p className="mt-0.5 shrink-0 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
        Think out loud. Four simple drills.
      </p>

      <div className="flex min-h-0 flex-1 items-center justify-center py-1">
        <BayHub size={118} minutes={ready ? stats.minutes : 0} />
      </div>

      <div className="grid shrink-0 grid-cols-2 gap-2">
        {CARDS.map((id) => {
          const meta = LIFT_META[id];
          return (
            <Link
              key={id}
              href={withBasePath(`/lift/${id}`)}
              className="card-ink flex min-h-0 flex-col overflow-hidden"
            >
              <LiftArt lift={id} className="h-[4.35rem] w-full" />
              <div className="px-2 py-1.5">
                <div className="font-display text-[1.02rem] leading-[0.95] text-char">
                  {meta.name}
                </div>
                <p className="mt-0.5 text-[11px] leading-tight text-muted">{meta.blurb}</p>
              </div>
            </Link>
          );
        })}
      </div>

      <div className="mt-2 flex shrink-0 gap-2">
        <Link
          href={withBasePath("/log")}
          className="chip flex-1 py-2 text-center font-mono text-[11px] uppercase tracking-[0.12em]"
        >
          Log
        </Link>
        <Link
          href={withBasePath("/settings")}
          className="chip flex-1 py-2 text-center font-mono text-[11px] uppercase tracking-[0.12em]"
        >
          Settings
        </Link>
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="btn-stamp flex-[1.35] py-2 font-display text-lg"
        >
          + Rep
        </button>
      </div>

      <LogRepModal
        open={open}
        onClose={() => setOpen(false)}
        onSave={({ lift, durationMin, rpe, note, title }) => {
          log({
            id: crypto.randomUUID(),
            at: new Date().toISOString(),
            lift,
            exerciseId: "real-world",
            title,
            durationMin,
            rpe: rpe as Rpe,
            kind: "real-world",
            note: note || undefined,
          });
        }}
      />
    </Screen>
  );
}
