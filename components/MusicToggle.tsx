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
      className={`rounded-full border px-2 py-1 font-mono uppercase tracking-[0.14em] ${
        on
          ? "border-amber text-amber shadow-[0_0_12px_rgba(255,176,0,0.4)]"
          : "border-white/20 text-muted"
      } ${compact ? "text-[10px]" : "text-[11px]"}`}
      aria-pressed={on}
    >
      {on ? "Music on" : "Music"}
    </button>
  );
}
