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
      className={`${on ? "pill-on" : "pill"} rounded-lg font-medium ${
        compact ? "px-2.5 py-1.5 text-xs" : "px-3 py-1.5 text-sm"
      }`}
      aria-pressed={on}
    >
      {on ? "Music: On" : "Music"}
    </button>
  );
}
