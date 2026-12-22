"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { BayHub } from "@/components/BayHub";
import { MusicToggle } from "@/components/MusicToggle";
import { LogRepModal } from "@/components/LogRepModal";
import { Screen } from "@/components/Screen";
import { useGym } from "@/components/GymProvider";
import { weekStats } from "@/lib/storage";
import { withBase } from "@/lib/paths";
import { LIFT_META, type LiftId, type Rpe } from "@/lib/types";

const CARDS: {
  id: LiftId;
  icon: string;
  tone: "plasma" | "amber";
}[] = [
  { id: "systems", icon: "candle", tone: "plasma" },
  { id: "decomposition", icon: "target", tone: "plasma" },
  { id: "rebuild", icon: "cycle", tone: "amber" },
  { id: "fermi", icon: "burst", tone: "plasma" },
];

function Icon({ name }: { name: string }) {
  if (name === "candle") {
    return (
      <svg viewBox="0 0 32 32" className="h-7 w-7 text-plasma">
        <path
          d="M16 4c2 3 2 5 0 7-2-2-2-4 0-7z"
          fill="currentColor"
          opacity="0.9"
        />
        <rect x="14" y="11" width="4" height="14" rx="1" fill="currentColor" />
        <path d="M10 27h12" stroke="currentColor" strokeWidth="2" />
      </svg>
    );
  }
  if (name === "target") {
    return (
      <svg viewBox="0 0 32 32" className="h-7 w-7 text-plasma">
        <circle cx="16" cy="16" r="11" fill="none" stroke="currentColor" strokeWidth="2" />
        <circle cx="16" cy="16" r="6" fill="none" stroke="currentColor" strokeWidth="2" />
        <circle cx="16" cy="16" r="2" fill="currentColor" />
      </svg>
    );
  }
  if (name === "cycle") {
    return (
      <svg viewBox="0 0 32 32" className="h-7 w-7 text-amber">
        <path
          d="M8 16a8 8 0 0 1 13-6l1-3 4 7-8 1 2-3a6 6 0 1 0 3 7"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 32 32" className="h-7 w-7 text-plasma">
      <circle cx="16" cy="16" r="3" fill="currentColor" />
      {Array.from({ length: 8 }).map((_, i) => {
        const a = (i / 8) * Math.PI * 2;
        return (
          <line
            key={i}
            x1={16 + Math.cos(a) * 6}
            y1={16 + Math.sin(a) * 6}
            x2={16 + Math.cos(a) * 13}
            y2={16 + Math.sin(a) * 13}
            stroke="currentColor"
            strokeWidth="2"
          />
        );
      })}
    </svg>
  );
}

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
        <h1 className="font-display text-[1.85rem] leading-none tracking-[0.06em]">
          Observatory-K <span className="text-white/40">//</span> Gym
        </h1>
        <div className="flex items-center gap-1.5">
          <MusicToggle compact />
          <span className="rounded-full border border-plasma px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em] text-plasma">
            Local
          </span>
        </div>
      </header>
      <p className="mt-0.5 shrink-0 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
        Think out loud. Four simple drills.
      </p>

      <div className="flex min-h-0 flex-1 items-center justify-center py-1">
        <BayHub size={128} minutes={ready ? stats.minutes : 0} />
      </div>

      <div className="grid shrink-0 grid-cols-2 gap-2">
        {CARDS.map((c) => {
          const meta = LIFT_META[c.id];
          return (
            <Link
              key={c.id}
              href={withBase(`/lift/${c.id}`)}
              className={`flex min-h-[5.4rem] flex-col justify-between rounded-2xl px-2.5 py-2 ${
                c.tone === "amber" ? "card-neon-amber" : "card-neon"
              }`}
            >
              <div className="flex items-center gap-2">
                <Icon name={c.icon} />
                <div className="font-display text-[1.05rem] leading-[0.95] tracking-wide">
                  {meta.name}
                </div>
              </div>
              <p className="text-[11px] leading-tight text-muted">{meta.blurb}</p>
            </Link>
          );
        })}
      </div>

      <div className="mt-2 flex shrink-0 gap-2">
        <Link
          href={withBase("/log")}
          className="flex-1 rounded-full border border-white/15 py-2 text-center text-[11px] uppercase tracking-[0.14em] text-muted"
        >
          Log
        </Link>
        <Link
          href={withBase("/settings")}
          className="flex-1 rounded-full border border-white/15 py-2 text-center text-[11px] uppercase tracking-[0.14em] text-muted"
        >
          Settings
        </Link>
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="btn-solar flex-[1.4] rounded-full py-2 font-display text-lg tracking-[0.06em]"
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
