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
      className={`${on ? "chip-on" : "chip"} px-2 py-1 font-mono uppercase tracking-[0.12em] ${
        compact ? "text-[10px]" : "text-[11px]"
      }`}
      aria-pressed={on}
    >
      {on ? "Music on" : "Music"}
    </button>
  );
}
