"use client";

import { useEffect } from "react";
import { gymAudio } from "@/lib/audio";
import type { VoiceStatus } from "@/lib/useThinkOutLoud";

export function VoiceOrb({
  bands,
  level,
  speaking,
  status,
  prompt,
}: {
  bands: number[];
  level: number;
  speaking: boolean;
  status: VoiceStatus;
  prompt: boolean;
  compact?: boolean;
}) {
  const live = status === "live";
  useEffect(() => {
    gymAudio.setDuck(live && speaking);
  }, [live, speaking]);

  const bars = bands.slice(0, 24);
  const label =
    status === "quiet"
      ? "Quiet mode"
      : status === "denied"
        ? "Mic blocked"
        : status === "requesting"
          ? "Starting mic..."
          : status === "unsupported"
            ? "No mic available"
            : prompt && live
              ? "Keep talking it through out loud"
              : speaking
                ? "Listening..."
                : "Think out loud";

  return (
    <div className="w-full shrink-0">
      <div className="flex items-center justify-between gap-3 rounded-xl border border-[rgba(124,200,255,0.2)] bg-bg-elev px-3 py-2">
        <div className="flex items-center gap-2">
          <span
            className={`h-2 w-2 rounded-full ${
              live && speaking
                ? "bg-accent-ice shadow-[0_0_8px_#7cc8ff]"
                : live
                  ? "bg-accent/70"
                  : "bg-muted/40"
            }`}
          />
          <span className="text-xs font-medium text-accent-light">{label}</span>
        </div>
        <div className="flex h-6 items-center gap-[3px]" aria-hidden>
          {bars.map((b, i) => {
            const amp = live ? Math.max(0.16, b * (speaking ? 1.15 : 0.45) + level * 0.25) : 0.14;
            const h = Math.min(100, Math.round(amp * 100));
            return (
              <span
                key={i}
                className="w-[3px] rounded-full bg-accent transition-[height] duration-75"
                style={{
                  height: `${h}%`,
                  opacity: live ? 0.55 + Math.min(0.45, amp * 0.5) : 0.25,
                }}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}
