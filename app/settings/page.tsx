"use client";

import Link from "next/link";
import { MusicToggle } from "@/components/MusicToggle";
import { useRef, useState } from "react";
import { useGym } from "@/components/GymProvider";
import { clearLog, exportLogJson } from "@/lib/storage";
import { withBase } from "@/lib/paths";

export default function SettingsPage() {
  const { replace, importJson } = useGym();
  const fileRef = useRef<HTMLInputElement>(null);
  const [msg, setMsg] = useState("");

  return (
    <div className="mx-auto min-h-dvh max-w-lg px-4 py-5">
      <div className="flex items-center justify-between">
        <Link
          href={withBase("/")}
          className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted"
        >
          ← Floor
        </Link>
        <MusicToggle compact />
      </div>
      <h1 className="mt-3 font-display text-5xl">Settings</h1>
      <p className="mt-3 rounded-2xl border border-plasma/40 px-4 py-3 font-mono text-xs uppercase tracking-[0.16em] text-plasma">
        Local-only · 0 bytes leave this device
      </p>
      <p className="mt-4 text-sm leading-relaxed text-muted">
        June 2177. The sphere has been lit for 83 years. Extropic silicon runs it.
        You train so a human can still take panel K-17. Nothing here phones home.
      </p>
      <div className="mt-6 space-y-3">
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
      {msg && <p className="mt-4 text-sm text-amber">{msg}</p>}
      <p className="mt-8 text-xs leading-relaxed text-muted">
        Voice stays in RAM for replay of the current set. The training log lives in
        localStorage. Quiet mode is for when you cannot speak. This gym is MIT
        licensed open source.
      </p>
    </div>
  );
}
