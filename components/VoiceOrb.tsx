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
}) {
  const live = status === "live";
  useEffect(() => {
    gymAudio.setDuck(live && speaking);
  }, [live, speaking]);
  return (
    <div className="relative mx-auto w-full max-w-sm">
      <div className="relative mx-auto h-40 w-40">
        <div
          className="absolute inset-0 rounded-full"
          style={{
            background: `conic-gradient(from 0deg, #19d7ff, #0077ff, #ffb000, #ff6a00, #19d7ff)`,
            transform: `scale(${1 + level * 0.18})`,
            filter: `blur(8px) saturate(${1 + level})`,
            opacity: live ? 0.85 : 0.25,
          }}
        />
        <svg viewBox="0 0 200 200" className="relative h-full w-full">
          <circle
            cx="100"
            cy="100"
            r="78"
            fill="none"
            stroke="#19d7ff"
            strokeWidth="2"
            opacity="0.35"
          />
          <circle
            cx="100"
            cy="100"
            r={62 + level * 16}
            fill="none"
            stroke="#ffb000"
            strokeWidth="3"
            className={speaking ? "pulse-ring" : ""}
          />
          {bands.map((b, i) => {
            const a = (i / bands.length) * Math.PI * 2 - Math.PI / 2;
            const inner = 48;
            const outer = inner + 8 + b * 36;
            return (
              <line
                key={i}
                x1={100 + Math.cos(a) * inner}
                y1={100 + Math.sin(a) * inner}
                x2={100 + Math.cos(a) * outer}
                y2={100 + Math.sin(a) * outer}
                stroke={i % 2 ? "#ffb000" : "#19d7ff"}
                strokeWidth="3"
                strokeLinecap="round"
              />
            );
          })}
        </svg>
      </div>
      <div className="mt-1 text-center">
        <p className="font-display text-2xl tracking-[0.14em] text-amber glow-amber">
          {status === "quiet"
            ? "Quiet mode"
            : status === "denied"
              ? "Mic blocked"
              : status === "requesting"
                ? "Mic live in a second"
                : status === "unsupported"
                  ? "No mic API"
                  : speaking
                    ? "Think out loud · mic active"
                    : "Think out loud · waiting"}
        </p>
        {prompt && live && (
          <p className="mt-1 text-sm text-plasma glow-plasma">
            Keep talking it through out loud
          </p>
        )}
      </div>
    </div>
  );
}
