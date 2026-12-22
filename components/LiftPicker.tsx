"use client";

import Link from "next/link";
import { DECOMPOSITIONS } from "@/lib/exercises/decomposition";
import { FERMIS } from "@/lib/exercises/fermi";
import { REBUILDS } from "@/lib/exercises/rebuild";
import { SYSTEMS } from "@/lib/exercises/systems";
import { MusicToggle } from "@/components/MusicToggle";
import { LIFT_DEFAULT_BOUND, loadBound, saveBound } from "@/lib/session";
import { withBase } from "@/lib/paths";
import { LIFT_META, type BoundMinutes, type LiftId } from "@/lib/types";
import { useEffect, useState } from "react";

const CATALOG: Record<
  LiftId,
  { id: string; title: string; setting: string }[]
> = {
  systems: SYSTEMS.map((e) => ({
    id: e.id,
    title: e.title,
    setting: e.setting,
  })),
  decomposition: DECOMPOSITIONS.map((e) => ({
    id: e.id,
    title: e.title,
    setting: e.setting,
  })),
  rebuild: REBUILDS.map((e) => ({
    id: e.id,
    title: e.title,
    setting: e.setting,
  })),
  fermi: FERMIS.map((e) => ({
    id: e.id,
    title: e.title,
    setting: e.setting,
  })),
};

export function LiftPicker({ lift }: { lift: LiftId }) {
  const meta = LIFT_META[lift];
  const items = CATALOG[lift];
  const [bound, setBound] = useState<BoundMinutes>(LIFT_DEFAULT_BOUND[lift]);

  useEffect(() => {
    setBound(loadBound(lift));
  }, [lift]);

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
      <h1 className="mt-3 font-display text-5xl tracking-wide">{meta.name}</h1>
      <p className="mt-1 text-sm text-plasma">{meta.muscle}</p>
      <p className="mt-2 text-sm text-muted">{meta.blurb}</p>
      <p className="mt-5 text-[11px] uppercase tracking-[0.2em] text-muted">
        Bound
      </p>
      <div className="mt-2 flex gap-2">
        {([5, 10, 15] as const).map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => {
              setBound(m);
              saveBound(lift, m);
            }}
            className={`min-h-11 flex-1 rounded-full border font-display text-xl ${
              bound === m
                ? "border-amber bg-amber/15 text-amber-hot"
                : "border-white/20 text-white/70"
            }`}
          >
            {m}m
          </button>
        ))}
      </div>
      <p className="mt-6 text-[11px] uppercase tracking-[0.2em] text-muted">
        Think out loud. Mic opens on the set.
      </p>
      <div className="mt-3 flex flex-col gap-3">
        {items.map((item, i) => (
          <Link
            key={item.id}
            href={withBase(`/lift/${lift}/${item.id}?bound=${bound}`)}
            className="card-neon flex items-center gap-3 rounded-2xl px-4 py-3"
          >
            <div className="font-display text-2xl text-plasma">
              {String(i + 1).padStart(2, "0")}
            </div>
            <div>
              <div className="font-display text-2xl tracking-wide">{item.title}</div>
              <div className="text-xs text-muted">{item.setting}</div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
