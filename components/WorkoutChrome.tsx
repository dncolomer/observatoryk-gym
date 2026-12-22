"use client";

import { useState } from "react";
import Link from "next/link";
import { EnergyBar } from "@/components/EnergyBar";
import { GuideSheet } from "@/components/GuideSheet";
import { LiftArt } from "@/components/LiftArt";
import { withBasePath } from "@/lib/paths";
import type { LiftId } from "@/lib/types";

export function formatClock(ms: number) {
  const s = Math.max(0, Math.ceil(ms / 1000));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
}

export function WorkoutShell({
  remainingMs,
  kicker,
  prompt,
  cta,
  ctaDisabled,
  onCta,
  lift,
  children,
  voiceOn,
  energy,
  talkingPct,
}: {
  remainingMs: number;
  kicker: string;
  prompt: string;
  cta: string;
  ctaDisabled?: boolean;
  onCta: () => void;
  lift: LiftId;
  children: React.ReactNode;
  voiceOn: boolean;
  energy: number;
  talkingPct: number;
}) {
  const [guide, setGuide] = useState(false);
  return (
    <div className="relative h-[var(--gym-h)] max-h-[var(--gym-h)] w-full overflow-hidden">
      <LiftArt lift={lift} className="absolute inset-0 h-full w-full opacity-25" />
      <div className="absolute inset-0 bg-[#04080f]/85" />
      <div className="relative z-10 mx-auto flex h-full w-full max-w-[390px] flex-col overflow-hidden px-3 pt-[max(0.4rem,env(safe-area-inset-top))] pb-[max(0.4rem,env(safe-area-inset-bottom))]">
        {voiceOn ? <EnergyBar energy={energy} talkingPct={talkingPct} /> : <div className="h-2" />}
        <header className="grid h-[52px] shrink-0 grid-cols-[1fr_auto_1fr] items-center">
          <div className="flex justify-start">
            <Link
              href={withBasePath("/")}
              className="btn-ghost grid h-12 w-12 place-items-center rounded-none text-2xl leading-none"
              aria-label="Exit set"
            >
              ×
            </Link>
          </div>
          <p className="text-center font-mono text-[22px] font-semibold tabular-nums tracking-tight text-[#f2f7ff]">
            {formatClock(remainingMs)}
          </p>
          <div className="flex items-center justify-end">
            <button
              type="button"
              onClick={() => setGuide(true)}
              className="grid h-12 w-12 place-items-center rounded-none border border-sky-300/25 text-base font-semibold text-accent-ice"
              aria-label="How it works"
            >
              ?
            </button>
          </div>
        </header>

        <div className="flex min-h-[52px] max-h-[72px] shrink-0 flex-col justify-center py-1">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-accent-light">
            {kicker}
          </p>
          <p className="mt-0.5 text-[16px] font-semibold leading-snug text-[#f2f7ff]">{prompt}</p>
        </div>

        <div className="flex min-h-0 flex-1 flex-col overflow-hidden">{children}</div>

        <div className="flex h-[72px] shrink-0 flex-col justify-end">
          <button
            type="button"
            className="btn-primary h-14 w-full rounded-none text-base"
            disabled={ctaDisabled}
            onClick={onCta}
          >
            {cta}
          </button>
        </div>
      </div>
      {guide && <GuideSheet onClose={() => setGuide(false)} />}
    </div>
  );
}
