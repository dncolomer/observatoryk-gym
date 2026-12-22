"use client";

import { useEffect, useState } from "react";
import { gymAudio } from "@/lib/audio";

export function MusicToggle({
  compact = false,
  touch = false,
}: {
  compact?: boolean;
  touch?: boolean;
}) {
  const [on, setOn] = useState(false);

  useEffect(() => {
    const t = window.setTimeout(() => setOn(gymAudio.isOn()), 0);
    return () => window.clearTimeout(t);
  }, []);

  return (
    <button
      type="button"
      onClick={async () => {
        const next = await gymAudio.toggleMusic();
        setOn(next);
      }}
      className={`${on ? "pill-on" : "pill"} rounded-none font-medium ${
        touch
          ? "grid h-12 min-w-12 place-items-center px-2.5 text-xs"
          : compact
            ? "px-2.5 py-1.5 text-xs"
            : "px-3 py-1.5 text-sm"
      }`}
      aria-pressed={on}
    >
      {on ? "Music: On" : "Music"}
    </button>
  );
}
