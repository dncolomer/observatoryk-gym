"use client";

import { useEffect, useState } from "react";
import { gymAudio } from "@/lib/audio";
import { useEnergyVoice } from "@/lib/useEnergyVoice";
import type { BoundMinutes } from "@/lib/types";

export function useWorkoutClock(
  bound: BoundMinutes,
  stopped: boolean,
  voiceOn: boolean,
  onFail: () => void,
) {
  const [remaining, setRemaining] = useState(bound * 60 * 1000);
  const [started] = useState(() => Date.now());
  const voice = useEnergyVoice({ active: !stopped && voiceOn, voiceOn, onFail });

  useEffect(() => {
    void gymAudio.cue("start");
  }, []);

  useEffect(() => {
    if (stopped) return;
    const id = window.setInterval(() => {
      setRemaining((r) => Math.max(0, r - 250));
    }, 250);
    return () => window.clearInterval(id);
  }, [stopped]);

  return {
    remaining,
    started,
    voiceOn,
    voice,
  };
}

export function formatElapsed(started: number) {
  const s = Math.max(1, Math.round((Date.now() - started) / 1000));
  return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
}

export function elapsedSeconds(started: number) {
  return Math.max(1, Math.round((Date.now() - started) / 1000));
}
