"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { BayHub } from "@/components/BayHub";
import { LiftBadge } from "@/components/LiftArt";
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
      <header className="flex shrink-0 items-center justify-between gap-3">
        <div className="min-w-0">
          <h1 className="text-[22px] font-semibold leading-tight tracking-[-0.02em] text-ink sm:text-2xl">
            Thinking Gym
          </h1>
          <p className="mt-0.5 text-[13px] leading-snug text-secondary sm:text-sm">
            Think out loud. Four mental drills.
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <MusicToggle compact />
          <span className="pill hidden min-h-9 items-center px-2.5 font-mono text-xs text-secondary sm:inline-flex">
            Local-only
          </span>
        </div>
      </header>

      <div className="mt-3 shrink-0 sm:mt-4">
        <BayHub
          minutes={ready ? stats.minutes : 0}
          count={ready ? stats.count : 0}
        />
      </div>

      <div className="flex min-h-0 flex-1 flex-col justify-center py-3 sm:py-4">
        <div className="grid max-h-full grid-cols-2 gap-2.5 sm:gap-3.5">
          {CARDS.map((id) => {
            const meta = LIFT_META[id];
            return (
              <Link
                key={id}
                href={withBasePath(`/lift/${id}`)}
                className="surface-card surface-card-interactive flex min-h-0 flex-col justify-between gap-4 p-4 sm:gap-6 sm:p-5"
              >
                <div className="flex items-start justify-between gap-2">
                  <LiftBadge lift={id} size="md" />
                  <span
                    className="font-mono text-xs text-muted"
                    aria-hidden="true"
                  >
                    →
                  </span>
                </div>
                <div className="min-h-0">
                  <h2 className="text-[17px] font-semibold leading-snug tracking-[-0.015em] text-ink sm:text-[19px]">
                    {meta.name}
                  </h2>
                  <p className="mt-1.5 text-[13px] leading-[1.45] text-secondary sm:text-[15px]">
                    {meta.blurb}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      <footer className="flex shrink-0 items-center gap-2 sm:gap-2.5">
        <Link
          href={withBasePath("/log")}
          className="btn-secondary flex min-h-12 flex-1 items-center justify-center px-3 text-[15px]"
        >
          Log
        </Link>
        <Link
          href={withBasePath("/settings")}
          className="btn-secondary flex min-h-12 flex-1 items-center justify-center px-3 text-[15px]"
        >
          Settings
        </Link>
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="btn-primary flex min-h-12 flex-[1.35] items-center justify-center px-4 text-[15px]"
        >
          + Log rep
        </button>
      </footer>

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
