"use client";

import { useState } from "react";
import Link from "next/link";
import { GuideSheet } from "@/components/GuideSheet";
import { LiftArt } from "@/components/LiftArt";
import { VoiceOrb } from "@/components/VoiceOrb";
import { withBasePath } from "@/lib/paths";
import type { LiftId } from "@/lib/types";
import type { VoiceStatus } from "@/lib/useThinkOutLoud";

export function formatClock(ms: number) {
  const s = Math.max(0, Math.ceil(ms / 1000));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
}

export function WorkoutShell({
  remainingMs,
  quiet,
  onToggleQuiet,
  kicker,
  prompt,
  cta,
  ctaDisabled,
  onCta,
  voice,
  lift,
  example,
  children,
}: {
  remainingMs: number;
  quiet: boolean;
  onToggleQuiet: () => void;
  kicker: string;
  prompt: string;
  cta: string;
  ctaDisabled?: boolean;
  onCta: () => void;
  lift: LiftId;
  example: string;
  voice: {
    bands: number[];
    level: number;
    speaking: boolean;
    status: VoiceStatus;
  };
  children: React.ReactNode;
}) {
  const [guide, setGuide] = useState(false);
  return (
    <div className="relative h-[var(--gym-h)] max-h-[var(--gym-h)] w-full overflow-hidden">
      <LiftArt lift={lift} className="absolute inset-0 h-full w-full opacity-25" />
      <div className="absolute inset-0 bg-[#04080f]/85" />
      <div className="relative z-10 mx-auto flex h-full w-full max-w-[390px] flex-col overflow-hidden px-3 pt-[max(0.4rem,env(safe-area-inset-top))] pb-[max(0.4rem,env(safe-area-inset-bottom))]">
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
        <div className="flex items-center justify-end gap-1">
          <button
            type="button"
            onClick={() => setGuide(true)}
            className="grid h-12 w-12 place-items-center rounded-none border border-sky-300/25 text-base font-semibold text-accent-ice"
            aria-label="How it works"
          >
            ?
          </button>
          <button
            type="button"
            onClick={onToggleQuiet}
            className={`grid h-12 min-w-12 place-items-center rounded-none px-2.5 text-xs font-semibold ${
              quiet ? "pill" : "pill-on"
            }`}
            aria-pressed={!quiet}
            aria-label={quiet ? "Microphone muted" : "Microphone on"}
          >
            {quiet ? "Off" : "Mic"}
          </button>
        </div>
      </header>

      <div className="flex min-h-[76px] max-h-[104px] shrink-0 flex-col justify-center py-1">
        <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-accent-light">
          {kicker}
        </p>
        <p className="mt-1 text-[18px] font-semibold leading-snug text-[#f2f7ff]">
          {prompt}
        </p>
      </div>

      <div className="flex min-h-0 flex-1 flex-col overflow-hidden">{children}</div>

      <div className="flex h-[124px] shrink-0 flex-col justify-end gap-2">
        <VoiceOrb
          bands={voice.bands}
          level={voice.level}
          speaking={voice.speaking}
          status={quiet ? "quiet" : voice.status}
        />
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
      {guide && <GuideSheet lift={lift} example={example} onClose={() => setGuide(false)} />}
    </div>
  );
}
