"use client";

import Link from "next/link";
import { useState } from "react";
import { DECOMPOSITIONS } from "@/lib/exercises/decomposition";
import { FERMIS } from "@/lib/exercises/fermi";
import { REBUILDS } from "@/lib/exercises/rebuild";
import { SYSTEMS } from "@/lib/exercises/systems";
import { MusicToggle } from "@/components/MusicToggle";
import { Screen } from "@/components/Screen";
import { withBase } from "@/lib/paths";
import { LIFT_META, type LiftId } from "@/lib/types";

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
  const [i, setI] = useState(0);
  const item = items[i];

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
      <h1 className="mt-2 shrink-0 font-display text-4xl leading-none tracking-wide">
        {meta.name}
      </h1>
      <p className="mt-1 shrink-0 text-sm text-plasma">{meta.muscle}</p>
      <p className="mt-1 shrink-0 text-sm text-muted">{meta.blurb}</p>

      <div className="mt-3 flex min-h-0 flex-1 flex-col">
        <p className="text-center font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
          {String(i + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
        </p>
        <div className="card-neon mt-2 flex min-h-0 flex-1 flex-col justify-center rounded-2xl px-4 py-4">
          <div className="font-display text-4xl leading-none tracking-wide">
            {item.title}
          </div>
          <div className="mt-2 text-sm text-muted">{item.setting}</div>
        </div>
        <div className="mt-3 flex shrink-0 items-center gap-2">
          <button
            type="button"
            className="grid h-12 w-12 place-items-center rounded-full border border-white/20 text-xl disabled:opacity-30"
            aria-label="Previous"
            disabled={i === 0}
            onClick={() => setI((n) => Math.max(0, n - 1))}
          >
            ‹
          </button>
          <Link
            href={withBase(`/lift/${lift}/${item.id}`)}
            className="btn-solar flex h-12 flex-1 items-center justify-center rounded-full font-display text-2xl tracking-wide"
          >
            Train this
          </Link>
          <button
            type="button"
            className="grid h-12 w-12 place-items-center rounded-full border border-white/20 text-xl disabled:opacity-30"
            aria-label="Next"
            disabled={i === items.length - 1}
            onClick={() => setI((n) => Math.min(items.length - 1, n + 1))}
          >
            ›
          </button>
        </div>
      </div>
    </Screen>
  );
}
