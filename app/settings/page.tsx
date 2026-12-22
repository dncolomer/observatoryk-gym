"use client";

import Link from "next/link";
import { MusicToggle } from "@/components/MusicToggle";
import { Screen } from "@/components/Screen";
import { useRef, useState } from "react";
import { useGym } from "@/components/GymProvider";
import { clearLog, exportLogJson } from "@/lib/storage";
import { withBase } from "@/lib/paths";

export default function SettingsPage() {
  const { replace, importJson } = useGym();
  const fileRef = useRef<HTMLInputElement>(null);
  const [msg, setMsg] = useState("");

  return (
    <Screen>
      <div className="flex shrink-0 items-center justify-between">
        <Link
          href={withBase("/")}
          className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted"
        >
          ← Floor
        </Link>
        <MusicToggle compact />
      </div>
      <h1 className="mt-2 shrink-0 font-display text-4xl leading-none">Settings</h1>
      <p className="mt-2 shrink-0 rounded-2xl border border-plasma/40 px-3 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-plasma">
        Local-only · 0 bytes leave this device
      </p>
      <p className="mt-2 shrink-0 text-sm leading-snug text-muted">
        Private drills on this phone. Nothing here phones home.
      </p>
      <div className="mt-3 flex min-h-0 flex-1 flex-col justify-center gap-2">
        <button
          type="button"
          className="card-neon w-full rounded-2xl px-4 py-3 text-left"
          onClick={() => {
            const blob = new Blob([exportLogJson()], { type: "application/json" });
            const url = URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url;
            a.download = "ok-gym-log.json";
            a.click();
            URL.revokeObjectURL(url);
            setMsg("Backup downloaded.");
          }}
        >
          Export JSON backup
        </button>
        <button
          type="button"
          className="card-neon w-full rounded-2xl px-4 py-3 text-left"
          onClick={() => fileRef.current?.click()}
        >
          Import JSON backup
        </button>
        <input
          ref={fileRef}
          type="file"
          accept="application/json"
          className="hidden"
          onChange={async (e) => {
            const file = e.target.files?.[0];
            if (!file) return;
            try {
              importJson(await file.text());
              setMsg("Backup restored.");
            } catch {
              setMsg("Could not read that file.");
            }
          }}
        />
        <button
          type="button"
          className="w-full rounded-2xl border border-danger/40 px-4 py-3 text-left text-danger"
          onClick={() => {
            if (confirm("Wipe the local log on this device?")) {
              replace(clearLog());
              setMsg("Log cleared.");
            }
          }}
        >
          Wipe local log
        </button>
      </div>
      {msg && <p className="mt-2 shrink-0 text-sm text-amber">{msg}</p>}
      <p className="mt-2 shrink-0 text-[11px] leading-snug text-muted">
        Voice stays in RAM for the current set. The log lives in localStorage. Quiet
        mode is for when you cannot speak.
      </p>
    </Screen>
  );
}
