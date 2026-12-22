"use client";

import { useEffect, useRef } from "react";
import { gymAudio } from "@/lib/audio";
import { ShareButtons } from "@/components/ShareButtons";
import { LIFT_BADGE } from "@/components/LiftIcon";
import { drawCompleteCard } from "@/lib/shareCard";
import { thinkingStats } from "@/lib/storage";
import { useGym } from "@/components/GymProvider";
import type { LiftId } from "@/lib/types";

export function SetComplete({
  elapsedLabel,
  talkingPct,
  voiceOn,
  lift,
  title,
  deltaLine,
  onDone,
  onAnalytics,
}: {
  elapsedLabel: string;
  talkingPct: number | null;
  voiceOn: boolean;
  lift: LiftId;
  title: string;
  deltaLine?: string;
  onDone: () => void;
  onAnalytics?: () => void;
}) {
  const logged = useRef(false);
  const { store } = useGym();
  const stats = thinkingStats(store.sessions);
  const streak = stats.streak || (store.sessions.length ? stats.streak : 1);

  useEffect(() => {
    void gymAudio.cue("complete");
  }, []);

  return (
    <div className="absolute inset-0 z-50 flex h-full max-h-full flex-col overflow-hidden bg-[#04080f] px-4 pt-[max(0.75rem,env(safe-area-inset-top))] pb-[max(0.75rem,env(safe-area-inset-bottom))]">
      <div className="mx-auto flex h-full w-full max-w-md flex-col items-center justify-center text-center">
        <p className="font-mono text-6xl font-bold tracking-tight text-[#f2f7ff]">{elapsedLabel}</p>
        {voiceOn && talkingPct !== null ? (
          <p className="mt-3 border border-[#5aaeff]/40 bg-accent/15 px-3 py-2 text-[16px] font-semibold text-accent-ice">
            {talkingPct}% talking · Voice Bonus
          </p>
        ) : (
          <p className="mt-3 text-base text-muted">Silent set complete</p>
        )}
        {deltaLine ? (
          <p className="mt-2 text-[15px] font-medium text-[#f2f7ff]">{deltaLine}</p>
        ) : null}
        <p className="mt-2 text-[13px] text-muted">{streak} day streak</p>
        <div className="mt-6 w-full">
          <ShareButtons
            tweet={`Finished ${title} in the Observatory-K Thinking Gym. ${elapsedLabel}${voiceOn && talkingPct !== null ? ` · Voice ${talkingPct}% talking` : ""}. ${streak} day streak. https://observatory-k.com`}
            filename="observatory-k-set.png"
            makeCanvas={() =>
              drawCompleteCard({
                category: LIFT_BADGE[lift],
                title,
                duration: elapsedLabel,
                voiceLine:
                  voiceOn && talkingPct !== null ? `Voice · ${talkingPct}% talking` : null,
                streak,
              })
            }
          />
        </div>
        <button
          type="button"
          className="btn-primary mt-4 h-14 w-full rounded-none"
          onClick={() => {
            if (logged.current) return;
            logged.current = true;
            onDone();
          }}
        >
          Back to Feed
        </button>
        {onAnalytics ? (
          <button
            type="button"
            className="btn-ghost mt-2 h-12 w-full rounded-none text-sm"
            onClick={onAnalytics}
          >
            Analytics
          </button>
        ) : null}
      </div>
    </div>
  );
}
