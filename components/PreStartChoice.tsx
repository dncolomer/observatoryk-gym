"use client";

import { useState } from "react";

export function PreStartChoice({
  onVoice,
  onSilent,
  onClose,
}: {
  onVoice: () => Promise<boolean>;
  onSilent: () => void;
  onClose: () => void;
}) {
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);

  return (
    <div className="absolute inset-0 z-50 flex h-[var(--gym-h)] max-h-[var(--gym-h)] flex-col overflow-hidden bg-[#04080f]/80">
      <button type="button" className="flex-1" aria-label="Close" onClick={onClose} />
      <div className="shrink-0 rounded-none border-t border-[#5aaeff]/40 bg-[#070e18] px-5 pb-[max(1rem,env(safe-area-inset-bottom))] pt-4">
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-accent-light">
          Before you start
        </p>
        <p className="mt-2 text-[18px] font-semibold leading-snug text-[#f2f7ff]">
          Think out loud, or go silent.
        </p>
        <button
          type="button"
          disabled={busy}
          className="btn-primary relative mt-4 flex h-16 w-full flex-col items-center justify-center rounded-none"
          onClick={async () => {
            setBusy(true);
            setErr("");
            const ok = await onVoice();
            setBusy(false);
            if (!ok) setErr("Mic blocked. Retry Think Out Loud or continue silent.");
          }}
        >
          <span className="absolute left-2 top-1 border border-[#5aaeff]/40 bg-accent/20 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-[0.12em] text-accent-ice">
            Voice bonus · Streak
          </span>
          <span>Think Out Loud (Mic On)</span>
          <span className="text-[12px] font-medium text-[#04080f]/80">
            Keep talking so the energy bar stays alive.
          </span>
        </button>
        <button
          type="button"
          className="btn-ghost mt-2 h-14 w-full rounded-none text-sm"
          onClick={onSilent}
        >
          Silent Mode (Mic Off)
          <span className="block text-[12px] font-medium text-muted">No mic, no voice bar.</span>
        </button>
        {err ? (
          <p className="mt-2 text-[13px] text-accent-ice">
            {err}{" "}
            <button type="button" className="underline" onClick={onSilent}>
              Continue in Silent Mode
            </button>
          </p>
        ) : null}
      </div>
    </div>
  );
}
