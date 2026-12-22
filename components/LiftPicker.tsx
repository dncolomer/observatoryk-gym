"use client";

import Link from "next/link";
import { useState } from "react";
import { DECOMPOSITIONS } from "@/lib/exercises/decomposition";
import { FERMIS } from "@/lib/exercises/fermi";
import { REBUILDS } from "@/lib/exercises/rebuild";
import { SYSTEMS } from "@/lib/exercises/systems";
import { LiftBadge } from "@/components/LiftArt";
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
      <header className="flex shrink-0 items-center justify-between gap-2">
        <Link
          href={withBasePath("/")}
          className="pill inline-flex min-h-9 items-center gap-1.5 px-3 text-sm font-medium text-secondary hover:text-ink"
        >
          <span aria-hidden="true">←</span>
          <span>Home</span>
        </Link>
        <MusicToggle compact />
      </header>

      <div className="mt-4 flex shrink-0 items-center gap-3.5">
        <LiftBadge lift={lift} size="lg" />
        <div className="min-w-0">
          <h1 className="text-2xl font-semibold leading-tight tracking-[-0.02em] text-ink sm:text-[26px]">
            {meta.name}
          </h1>
          <p className="mt-0.5 text-[15px] leading-snug text-secondary">
            {meta.blurb}
          </p>
        </div>
      </div>

      <div className="mt-4 flex min-h-0 flex-1 flex-col">
        <div className="flex shrink-0 items-center justify-between">
          <span className="font-mono text-xs uppercase tracking-[0.12em] text-secondary">
            Choose an exercise
          </span>
          <span className="font-mono text-xs text-muted tabular-nums">
            {String(i + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
          </span>
        </div>

        <div className="surface-card mt-2.5 flex min-h-0 flex-1 flex-col justify-between p-5 sm:p-6">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
            <span className="font-mono text-xs uppercase tracking-[0.1em] text-accent">
              {meta.muscle}
            </span>
          </div>

          <div className="my-auto py-4">
            <h2 className="text-2xl font-semibold leading-snug tracking-[-0.02em] text-ink sm:text-[28px]">
              {item.title}
            </h2>
            <p className="mt-2 text-base leading-relaxed text-secondary">
              {item.setting}
            </p>
          </div>

          <div className="flex items-center gap-1.5">
            {items.map((entry, idx) => (
              <button
                key={entry.id}
                type="button"
                aria-label={`Select ${entry.title}`}
                onClick={() => setI(idx)}
                className={`h-1.5 flex-1 rounded-full transition-colors ${
                  idx === i
                    ? "bg-accent"
                    : "bg-[rgba(157,217,255,0.16)] hover:bg-[rgba(157,217,255,0.28)]"
                }`}
              />
            ))}
          </div>
        </div>

        <div className="mt-3 flex shrink-0 items-center gap-2.5 sm:mt-4">
          <button
            type="button"
            className="btn-secondary grid h-12 w-12 shrink-0 place-items-center text-xl disabled:opacity-35"
            aria-label="Previous exercise"
            disabled={i === 0}
            onClick={() => setI((n) => Math.max(0, n - 1))}
          >
            ‹
          </button>
          <Link
            href={withBasePath(`/lift/${lift}/${item.id}`)}
            className="btn-primary flex min-h-12 flex-1 items-center justify-center px-5 text-base"
          >
            Open drill
          </Link>
          <button
            type="button"
            className="btn-secondary grid h-12 w-12 shrink-0 place-items-center text-xl disabled:opacity-35"
            aria-label="Next exercise"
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
