"use client";

import { useEffect, useState } from "react";
import { LIFT_META, RPE_LABELS, type LiftId, type Rpe } from "@/lib/types";

export function LogRepModal({
  open,
  onClose,
  onSave,
}: {
  open: boolean;
  onClose: () => void;
  onSave: (v: {
    lift: LiftId;
    durationMin: number;
    rpe: Rpe;
    note: string;
    title: string;
  }) => void;
}) {
  const [lift, setLift] = useState<LiftId>("systems");
  const [minutes, setMinutes] = useState(20);
  const [rpe, setRpe] = useState<Rpe>(3);
  const [note, setNote] = useState("");
  const [title, setTitle] = useState("");

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-40 flex h-dvh max-h-dvh items-center justify-center overflow-hidden bg-void/80 p-3 backdrop-blur-xs">
      <button
        type="button"
        className="absolute inset-0"
        aria-label="Dismiss"
        onClick={onClose}
      />
      <div className="surface-card relative z-10 flex max-h-[min(100dvh-1.5rem,38rem)] w-full max-w-md flex-col overflow-hidden bg-card p-4 sm:p-5">
        <div className="flex shrink-0 items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold leading-tight text-ink">
              Log a real-world rep
            </h2>
            <p className="mt-0.5 text-[13px] text-secondary">
              Thinking you did outside the app. Saved locally.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="pill grid h-9 w-9 shrink-0 place-items-center text-lg text-secondary hover:text-ink"
            aria-label="Close"
          >
            ×
          </button>
        </div>

        <div className="mt-3 grid shrink-0 grid-cols-2 gap-1.5">
          {(Object.keys(LIFT_META) as LiftId[]).map((id) => (
            <button
              key={id}
              type="button"
              onClick={() => setLift(id)}
              className={`min-h-10 px-3 py-1.5 text-left text-[13px] font-medium ${
                lift === id ? "pill-active" : "pill"
              }`}
            >
              {LIFT_META[id].shortName}
            </button>
          ))}
        </div>

        <div className="mt-2.5 grid shrink-0 grid-cols-[1fr_5.5rem] gap-2">
          <label className="block text-xs font-medium text-secondary">
            Title
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="What did you work through?"
              className="input-field mt-1 min-h-10 w-full min-w-0 px-3 text-sm"
            />
          </label>
          <label className="block text-xs font-medium text-secondary">
            Minutes
            <input
              type="number"
              min={1}
              max={240}
              value={minutes}
              onChange={(e) => setMinutes(Number(e.target.value) || 1)}
              className="input-field mt-1 min-h-10 w-full min-w-0 px-2.5 text-center font-mono text-sm tabular-nums"
            />
          </label>
        </div>

        <div className="mt-2.5 shrink-0">
          <span className="block text-xs font-medium text-secondary">
            Effort
          </span>
          <div className="mt-1 grid grid-cols-5 gap-1.5">
            {([1, 2, 3, 4, 5] as const).map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => setRpe(n)}
                className={`min-h-9 px-1 text-xs font-medium ${
                  rpe === n ? "pill-active" : "pill"
                }`}
              >
                {RPE_LABELS[n]}
              </button>
            ))}
          </div>
        </div>

        <label className="mt-2.5 block shrink-0 text-xs font-medium text-secondary">
          Note (optional)
          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            rows={2}
            placeholder="Key takeaway or insight"
            className="input-field mt-1 h-14 w-full min-w-0 resize-none px-3 py-2 text-sm"
          />
        </label>

        <button
          type="button"
          className="btn-primary mt-3 min-h-12 w-full shrink-0 text-[15px]"
          onClick={() => {
            onSave({
              lift,
              durationMin: minutes,
              rpe,
              note,
              title: title.trim() || "Real-world rep",
            });
            onClose();
            setNote("");
            setTitle("");
          }}
        >
          Save to device
        </button>
      </div>
    </div>
  );
}
