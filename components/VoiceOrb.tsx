"use client";

import { useEffect, useMemo } from "react";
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

  const d = useMemo(() => {
    const n = Math.max(2, bands.length);
    const amp = live ? (speaking ? 1 : 0.25) * (0.35 + level * 1.35) : 0.06;
    return bands
      .map((b, i) => {
        const x = (i / (n - 1)) * 240;
        const y = 24 - b * 18 * amp;
        return `${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`;
      })
      .join(" ");
  }, [bands, live, speaking, level]);

  const statusText =
    status === "quiet"
      ? "Quiet mode"
      : status === "denied"
        ? "Mic blocked — type below"
        : status === "requesting"
          ? "Starting mic…"
          : status === "unsupported"
            ? "No mic API — type below"
            : prompt
              ? "Keep talking it through"
              : speaking
                ? "Listening — voice active"
                : "Think out loud";

  return (
    <div className="surface-card flex w-full shrink-0 items-center gap-3 px-3 py-2">
      <div className="flex min-w-0 shrink-0 items-center gap-2">
        <span
          className={`h-2 w-2 shrink-0 rounded-full transition-colors ${
            live && speaking
              ? "bg-accent"
              : live
                ? "bg-ice/60"
                : "bg-muted"
          }`}
          aria-hidden="true"
        />
        <span className="font-mono text-xs text-secondary">
          {statusText}
        </span>
      </div>

      <div className="h-8 min-w-0 flex-1 overflow-hidden">
        <svg
          viewBox="0 0 240 32"
          className="h-full w-full"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <line
            x1="0"
            x2="240"
            y1="24"
            y2="24"
            stroke="rgba(157, 217, 255, 0.16)"
            strokeWidth="1"
          />
          <path
            d={d}
            fill="none"
            stroke={live ? "#5aaeff" : "#7b96b2"}
            strokeWidth="1.6"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
        </svg>
      </div>
    </div>
  );
}
