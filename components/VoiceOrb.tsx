"use client";

import { useEffect } from "react";
import { gymAudio } from "@/lib/audio";
import type { VoiceStatus } from "@/lib/useThinkOutLoud";

export function VoiceOrb({
  bands,
  level,
  speaking,
  status,
}: {
  bands: number[];
  level: number;
  speaking: boolean;
  status: VoiceStatus;
  prompt?: boolean;
  compact?: boolean;
}) {
  const live = status === "live";
  useEffect(() => {
    gymAudio.setDuck(live && speaking);
  }, [live, speaking]);

  const bars = bands.slice(0, 32);

  return (
    <div
      className={`flex h-12 w-full shrink-0 items-center justify-center rounded-none ${
        live
          ? "bg-[rgba(77,166,255,0.08)] shadow-[inset_0_0_24px_rgba(77,166,255,0.18)]"
          : "bg-bg-elev"
      }`}
      aria-label={live ? "Microphone active" : "Microphone idle"}
    >
      <div className="flex h-7 items-end gap-[2px]" aria-hidden>
        {bars.map((b, i) => {
          const idle = 0.22 + (Math.sin(i * 0.55) + 1) * 0.08;
          const amp = live
            ? Math.max(idle, b * (speaking ? 1.25 : 0.55) + level * 0.35)
            : 0.14;
          const h = Math.min(100, Math.round(amp * 100));
          return (
            <span
              key={i}
              className="w-[3px] rounded-none bg-accent transition-[height] duration-75"
              style={{
                height: `${h}%`,
                opacity: live ? 0.75 + Math.min(0.25, amp * 0.4) : 0.28,
                boxShadow: live && speaking ? "0 0 8px #4da6ff" : undefined,
              }}
            />
          );
        })}
      </div>
    </div>
  );
}
