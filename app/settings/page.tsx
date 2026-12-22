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
      <div className="flex shrink-0 items-center justify-between pb-2">
        <Link
          href={withBasePath("/")}
          className="pill rounded-none px-3 py-1.5 text-xs font-medium"
        >
          ← Back
        </Link>
        <MusicToggle compact />
      </div>

      <h1 className="shrink-0 text-2xl font-bold text-text sm:text-3xl">Settings</h1>
      <p className="mt-2 shrink-0 rounded-none border border-accent/35 bg-accent/10 px-3.5 py-2.5 font-mono text-xs text-accent-ice">
        Local-only · 0 bytes leave this device
      </p>
      <p className="mt-2 shrink-0 text-sm leading-relaxed text-muted">
        Everything stays on your device. No accounts, no tracking, no uploads.
      </p>

      <div className="mt-4 flex min-h-0 flex-1 flex-col justify-center gap-2.5">
        <button
          type="button"
          className="btn-ghost min-h-12 w-full rounded-none px-4 text-left text-base font-medium"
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
          className="btn-ghost min-h-12 w-full rounded-none px-4 text-left text-base font-medium"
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
          className="min-h-12 w-full rounded-none border border-danger/40 bg-danger/10 px-4 text-left text-base font-medium text-danger"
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

      {msg && <p className="mt-2 shrink-0 text-sm text-accent-ice">{msg}</p>}
      <p className="mt-2 shrink-0 text-xs leading-relaxed text-muted">
        Voice audio stays in memory during your set. Your training log lives in
        browser storage. Use quiet mode whenever you prefer to type.
      </p>
    </Screen>
  );
}
