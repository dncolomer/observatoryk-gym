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
    const amp = live ? (speaking ? 1 : 0.28) * (0.35 + level * 1.4) : 0.08;
    return bands
      .map((b, i) => {
        const x = (i / (n - 1)) * 200;
        const y = 28 - b * 22 * amp;
        return `${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`;
      })
      .join(" ");
  }, [bands, live, speaking, level]);

  const needle = 8 + level * 40 * (speaking ? 1 : 0.25);

  return (
    <div className="w-full shrink-0">
      <div className="card-ink relative h-14 overflow-hidden">
        <svg viewBox="0 0 200 56" className="h-full w-full" preserveAspectRatio="none">
          {Array.from({ length: 7 }).map((_, i) => (
            <line
              key={`h${i}`}
              x1="0"
              x2="200"
              y1={8 * i}
              y2={8 * i}
              stroke="#385967"
              strokeOpacity="0.18"
              strokeWidth="0.6"
            />
          ))}
          {Array.from({ length: 11 }).map((_, i) => (
            <line
              key={`v${i}`}
              y1="0"
              y2="56"
              x1={i * 20}
              x2={i * 20}
              stroke="#385967"
              strokeOpacity="0.16"
              strokeWidth="0.6"
            />
          ))}
          <path
            d={d}
            fill="none"
            stroke="#a84815"
            strokeWidth="1.8"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
          <line
            x1="188"
            y1="50"
            x2="188"
            y2={50 - needle}
            stroke="#1b648d"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <circle cx="188" cy="50" r="2.4" fill="#203343" />
        </svg>
      </div>
      <p className="mt-0.5 text-center font-mono text-[10px] uppercase tracking-[0.16em] text-rust">
        {status === "quiet"
          ? "Quiet mode"
          : status === "denied"
            ? "Mic blocked"
            : status === "requesting"
              ? "Mic live in a second"
              : status === "unsupported"
                ? "No mic API"
                : speaking
                  ? "Think out loud"
                  : "Think out loud"}
      </p>
      {prompt && live && (
        <p className="text-center font-mono text-[10px] text-steel">Keep talking it through</p>
      )}
    </div>
  );
}
