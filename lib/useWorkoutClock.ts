"use client";

import { useEffect, useState } from "react";
import { gymAudio } from "@/lib/audio";
import { loadQuiet, saveQuiet } from "@/lib/session";
import { useThinkOutLoud } from "@/lib/useThinkOutLoud";
import type { BoundMinutes } from "@/lib/types";

export function useWorkoutClock(bound: BoundMinutes, stopped: boolean) {
  const [remaining, setRemaining] = useState(bound * 60 * 1000);
  const [started] = useState(() => Date.now());
  const [quiet, setQuiet] = useState(false);
  const voice = useThinkOutLoud({ active: !stopped, quiet });

  useEffect(() => {
    setQuiet(loadQuiet());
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
    quiet,
    toggleQuiet: () => {
      const next = !quiet;
      setQuiet(next);
      saveQuiet(next);
    },
    voice,
  };
}

export function formatElapsed(started: number) {
  const s = Math.max(1, Math.round((Date.now() - started) / 1000));
  return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
}
