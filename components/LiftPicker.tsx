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
      <div className="flex shrink-0 items-center justify-between gap-2 pb-2">
        <Link
          href={withBasePath("/")}
          className="pill rounded-lg px-3 py-1.5 text-xs font-medium"
        >
          ← Back
        </Link>
        <span className="font-mono text-xs text-muted">
          {i + 1} / {items.length}
        </span>
        <MusicToggle compact />
      </div>

      <div className="shrink-0">
        <h1 className="text-2xl font-bold tracking-tight text-text sm:text-3xl">
          {meta.name}
        </h1>
        <p className="mt-0.5 text-sm text-muted sm:text-base">{meta.blurb}</p>
      </div>

      <div className="relative mt-3 flex min-h-0 flex-1 flex-col overflow-hidden rounded-2xl border border-[rgba(124,200,255,0.22)] bg-surface">
        <LiftArt lift={lift} className="absolute inset-0 h-full w-full" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#04080f]/95 via-[#04080f]/45 to-transparent" />
        <div className="relative mt-auto p-4 sm:p-6">
          <span className="font-mono text-xs uppercase tracking-wider text-accent-light">
            Scenario {i + 1}
          </span>
          <h2 className="mt-1 text-2xl font-bold leading-tight text-text sm:text-3xl">
            {item.title}
          </h2>
          <p className="mt-1 text-sm text-[#c7daf0] sm:text-base">{item.setting}</p>
        </div>
      </div>

      <div className="mt-3 flex shrink-0 items-center gap-2.5">
        <button
          type="button"
          className="btn-ghost grid h-12 w-12 shrink-0 place-items-center rounded-xl text-xl disabled:opacity-35"
          aria-label="Previous"
          disabled={i === 0}
          onClick={() => setI((n) => Math.max(0, n - 1))}
        >
          ‹
        </button>
        <Link
          href={withBasePath(`/lift/${lift}/${item.id}`)}
          className="btn-primary flex min-h-12 flex-1 items-center justify-center rounded-xl text-base"
        >
          Open drill
        </Link>
        <button
          type="button"
          className="btn-ghost grid h-12 w-12 shrink-0 place-items-center rounded-xl text-xl disabled:opacity-35"
          aria-label="Next"
          disabled={i === items.length - 1}
          onClick={() => setI((n) => Math.min(items.length - 1, n + 1))}
        >
          ›
        </button>
      </div>
    </Screen>
  );
}
