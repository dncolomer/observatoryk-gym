"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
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
    <Screen wide>
      <header className="flex shrink-0 items-center justify-between gap-2 pb-2.5 sm:pb-3">
        <div className="flex min-w-0 items-baseline gap-2.5">
          <h1 className="truncate text-lg font-bold tracking-tight text-text sm:text-xl">
            Thinking Gym
          </h1>
          <span className="shrink-0 font-mono text-xs font-medium text-accent-light">
            {ready ? stats.minutes : 0} min this week
          </span>
        </div>
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <MusicToggle compact />
          <Link
            href={withBasePath("/log")}
            className="pill hidden rounded-lg px-3 py-1.5 text-xs font-medium sm:inline-flex"
          >
            Log
          </Link>
          <Link
            href={withBasePath("/settings")}
            className="pill hidden rounded-lg px-3 py-1.5 text-xs font-medium sm:inline-flex"
          >
            Settings
          </Link>
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="btn-primary hidden rounded-lg px-3.5 py-1.5 text-xs sm:inline-flex"
          >
            + Log rep
          </button>
        </div>
      </header>

      <main className="grid min-h-0 flex-1 grid-cols-2 grid-rows-2 gap-2.5 sm:gap-4">
        {CARDS.map((id) => {
          const meta = LIFT_META[id];
          return (
            <Link
              key={id}
              href={withBasePath(`/lift/${id}`)}
              className="group relative flex min-h-0 flex-col overflow-hidden rounded-2xl border border-[rgba(124,200,255,0.22)] bg-surface transition duration-150 hover:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <LiftArt
                lift={id}
                className="absolute inset-0 h-full w-full transition duration-300 group-hover:scale-[1.03]"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#04080f]/95 via-[#04080f]/45 to-transparent" />
              <div className="relative mt-auto p-3 sm:p-4">
                <h2 className="text-base font-bold leading-tight text-text sm:text-xl">
                  {meta.name}
                </h2>
                <p className="mt-1 text-[13px] leading-snug text-[#c7daf0] sm:text-sm">
                  {meta.blurb}
                </p>
              </div>
            </Link>
          );
        })}
      </main>

      <nav className="mt-2.5 flex shrink-0 items-center gap-2 sm:hidden">
        <Link
          href={withBasePath("/log")}
          className="btn-ghost flex min-h-12 flex-1 items-center justify-center rounded-xl text-sm font-medium"
        >
          Log
        </Link>
        <Link
          href={withBasePath("/settings")}
          className="btn-ghost flex min-h-12 flex-1 items-center justify-center rounded-xl text-sm font-medium"
        >
          Settings
        </Link>
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="btn-primary flex min-h-12 flex-[1.35] items-center justify-center rounded-xl text-sm"
        >
          + Log rep
        </button>
      </nav>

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
