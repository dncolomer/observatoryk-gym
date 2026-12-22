"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { BayHub } from "@/components/BayHub";
import { MusicToggle } from "@/components/MusicToggle";
import { LogRepModal } from "@/components/LogRepModal";
import { useGym } from "@/components/GymProvider";
import { LIFT_DEFAULT_BOUND } from "@/lib/session";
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
      <svg viewBox="0 0 32 32" className="h-9 w-9 text-plasma">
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
      <svg viewBox="0 0 32 32" className="h-9 w-9 text-plasma">
        <circle cx="16" cy="16" r="11" fill="none" stroke="currentColor" strokeWidth="2" />
        <circle cx="16" cy="16" r="6" fill="none" stroke="currentColor" strokeWidth="2" />
        <circle cx="16" cy="16" r="2" fill="currentColor" />
      </svg>
    );
  }
  if (name === "cycle") {
    return (
      <svg viewBox="0 0 32 32" className="h-9 w-9 text-amber">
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
    <svg viewBox="0 0 32 32" className="h-9 w-9 text-plasma">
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
    <div className="mx-auto flex min-h-dvh w-full max-w-lg flex-col overflow-x-hidden px-4 pb-8 pt-4">
      <header className="flex flex-wrap items-center justify-between gap-2">
        <h1 className="font-display text-3xl tracking-[0.06em] sm:text-4xl">
          Observatory-K <span className="text-white/40">//</span> Gym
        </h1>
        <div className="flex items-center gap-2">
          <MusicToggle />
          <span className="rounded-full border border-plasma px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.16em] text-plasma shadow-[0_0_12px_#19d7ff]">
            Local only
          </span>
        </div>
      </header>
      <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
        Cognitive Conditioning Bay · June 2177
      </p>

      <div className="mt-4">
        <BayHub size={280} minutes={ready ? stats.minutes : 0} />
      </div>

      <div className="relative z-20 mt-2 flex justify-center gap-2">
        <Link
          href={withBase("/log")}
          className="rounded-full border border-white/15 px-3 py-1 text-[11px] uppercase tracking-[0.16em] text-muted"
        >
          Training log
        </Link>
        <Link
          href={withBase("/settings")}
          className="rounded-full border border-white/15 px-3 py-1 text-[11px] uppercase tracking-[0.16em] text-muted"
        >
          Settings
        </Link>
      </div>

      <div className="mt-5 flex flex-col gap-3">
        {CARDS.map((c) => {
          const meta = LIFT_META[c.id];
          const bound = LIFT_DEFAULT_BOUND[c.id];
          return (
            <Link
              key={c.id}
              href={withBase(`/lift/${c.id}`)}
              className={`flex items-center gap-3 rounded-2xl px-3 py-3 ${
                c.tone === "amber" ? "card-neon-amber" : "card-neon"
              }`}
            >
              <div className="grid h-14 w-14 place-items-center rounded-xl border border-white/10 bg-black/40">
                <Icon name={c.icon} />
              </div>
              <div className="min-w-0 flex-1">
                <div className="font-display text-2xl leading-none tracking-wide">
                  {meta.name}
                </div>
                <p className="mt-1 text-xs leading-snug text-muted">{meta.blurb}</p>
              </div>
              <div className="grid h-12 w-12 place-items-center rounded-xl border border-white/20 font-display text-lg text-plasma">
                {bound}m
              </div>
            </Link>
          );
        })}
      </div>

      <button
        type="button"
        onClick={() => setOpen(true)}
        className="btn-solar mt-5 min-h-14 w-full rounded-full font-display text-2xl tracking-[0.08em]"
      >
        + Log real-world rep
      </button>

      <p className="mt-6 text-center font-mono text-[10px] uppercase tracking-[0.2em] text-white/35">
        Local-only · 0 bytes leave this device
      </p>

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
    </div>
  );
}
