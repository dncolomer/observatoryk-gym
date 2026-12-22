"use client";

import { useEffect, useState } from "react";
import { gymAudio } from "@/lib/audio";

export function MusicToggle({ compact = false }: { compact?: boolean }) {
  const [on, setOn] = useState(false);

  useEffect(() => {
    setOn(gymAudio.isOn());
  }, []);

  return (
    <button
      type="button"
      onClick={async () => {
        const next = await gymAudio.toggleMusic();
        setOn(next);
      }}
      className={`${
        on ? "pill-active" : "pill"
      } inline-flex min-h-9 items-center gap-1.5 px-3 font-mono text-xs font-medium tracking-[0.06em] ${
        compact ? "" : "min-h-10 px-3.5"
      }`}
      aria-pressed={on}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          on ? "bg-accent" : "bg-muted"
        }`}
        aria-hidden="true"
      />
      <span>{on ? "Music on" : "Music"}</span>
    </button>
  );
}
