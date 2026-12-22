"use client";

import Link from "next/link";
import { MusicToggle } from "@/components/MusicToggle";
import { Screen } from "@/components/Screen";
import { useRef, useState } from "react";
import { useGym } from "@/components/GymProvider";
import { clearLog, exportLogJson } from "@/lib/storage";
import { withBasePath } from "@/lib/paths";

export default function SettingsPage() {
  const { replace, importJson } = useGym();
  const fileRef = useRef<HTMLInputElement>(null);
  const [msg, setMsg] = useState("");

  return (
    <Screen>
      <header className="flex shrink-0 items-center justify-between gap-2">
        <Link
          href={withBasePath("/")}
          className="pill inline-flex min-h-9 items-center gap-1.5 px-3 text-sm font-medium text-secondary hover:text-ink"
        >
          <span aria-hidden="true">←</span>
          <span>Home</span>
        </Link>
        <MusicToggle compact />
      </header>

      <div className="mt-4 shrink-0">
        <h1 className="text-2xl font-semibold leading-tight tracking-[-0.02em] text-ink">
          Settings
        </h1>
        <div className="surface-card mt-3 flex items-center gap-2.5 px-4 py-3">
          <span
            className="h-2 w-2 shrink-0 rounded-full bg-accent"
            aria-hidden="true"
          />
          <p className="font-mono text-xs text-ice">
            Local-only · 0 bytes leave this device
          </p>
        </div>
        <p className="mt-2.5 text-[15px] leading-relaxed text-secondary">
          Your drills, notes, and logs stay on this device. Export a JSON backup
          anytime.
        </p>
      </div>

      <div className="mt-5 flex shrink-0 flex-col gap-2.5">
        <button
          type="button"
          className="btn-secondary flex min-h-12 w-full items-center justify-between px-4 text-left text-[15px]"
          onClick={() => {
            const blob = new Blob([exportLogJson()], {
              type: "application/json",
            });
            const url = URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url;
            a.download = "ok-gym-log.json";
            a.click();
            URL.revokeObjectURL(url);
            setMsg("Backup downloaded.");
          }}
        >
          <span>Export JSON backup</span>
          <span className="font-mono text-xs text-secondary" aria-hidden="true">
            ↓
          </span>
        </button>

        <button
          type="button"
          className="btn-secondary flex min-h-12 w-full items-center justify-between px-4 text-left text-[15px]"
          onClick={() => fileRef.current?.click()}
        >
          <span>Import JSON backup</span>
          <span className="font-mono text-xs text-secondary" aria-hidden="true">
            ↑
          </span>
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
          className="flex min-h-12 w-full items-center justify-between rounded-[10px] border border-danger/40 bg-card px-4 text-left text-[15px] font-medium text-danger transition-colors hover:border-danger/70 hover:bg-card-hover"
          onClick={() => {
            if (confirm("Wipe the local log on this device?")) {
              replace(clearLog());
              setMsg("Log cleared.");
            }
          }}
        >
          <span>Wipe local log</span>
          <span className="font-mono text-xs" aria-hidden="true">
            ×
          </span>
        </button>
      </div>

      {msg && (
        <p className="mt-3 shrink-0 font-mono text-sm text-ice">{msg}</p>
      )}
      <p className="mt-auto shrink-0 border-t border-[rgba(157,217,255,0.12)] pt-3 text-[13px] leading-relaxed text-secondary">
        Voice stays in memory for the active set only. Logs are saved in
        localStorage. Use Type mode whenever you cannot speak aloud.
      </p>
    </Screen>
  );
}
