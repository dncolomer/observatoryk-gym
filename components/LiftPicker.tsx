"use client";

import Link from "next/link";
import { useState } from "react";
import { DECOMPOSITIONS } from "@/lib/exercises/decomposition";
import { FERMIS } from "@/lib/exercises/fermi";
import { REBUILDS } from "@/lib/exercises/rebuild";
import { SYSTEMS } from "@/lib/exercises/systems";
import { LiftArt } from "@/components/LiftArt";
import { MusicToggle } from "@/components/MusicToggle";
import { Screen } from "@/components/Screen";
import { withBasePath } from "@/lib/paths";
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
          href={withBasePath("/")}
          className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted"
        >
          ← Floor
        </Link>
        <MusicToggle compact />
      </div>
      <h1 className="mt-1 shrink-0 font-display text-3xl leading-none text-char">{meta.name}</h1>
      <p className="mt-0.5 shrink-0 font-mono text-[11px] uppercase tracking-[0.14em] text-steel">
        {meta.muscle}
      </p>
      <p className="mt-0.5 shrink-0 text-sm text-muted">{meta.blurb}</p>

      <div className="mt-2 flex min-h-0 flex-1 flex-col">
        <p className="text-center font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
          {String(i + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
        </p>
        <div className="card-ink mt-2 flex min-h-0 flex-1 flex-col overflow-hidden">
          <LiftArt lift={lift} className="h-[7.5rem] w-full shrink-0" />
          <div className="flex min-h-0 flex-1 flex-col justify-center px-3 py-2">
            <div className="font-display text-3xl leading-none text-char">{item.title}</div>
            <div className="mt-1 text-sm text-muted">{item.setting}</div>
          </div>
        </div>
        <div className="mt-2 flex shrink-0 items-center gap-2">
          <button
            type="button"
            className="chip grid h-11 w-11 place-items-center text-xl disabled:opacity-30"
            aria-label="Previous"
            disabled={i === 0}
            onClick={() => setI((n) => Math.max(0, n - 1))}
          >
            ‹
          </button>
          <Link
            href={withBasePath(`/lift/${lift}/${item.id}`)}
            className="btn-stamp flex h-11 flex-1 items-center justify-center font-display text-2xl"
          >
            Train this
          </Link>
          <button
            type="button"
            className="chip grid h-11 w-11 place-items-center text-xl disabled:opacity-30"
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
