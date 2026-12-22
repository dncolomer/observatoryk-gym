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
    <div className="fixed inset-0 z-40 flex h-dvh max-h-dvh items-center justify-center overflow-hidden bg-black/75 p-3 backdrop-blur-xs">
      <button
        type="button"
        className="absolute inset-0"
        aria-label="Dismiss"
        onClick={onClose}
      />
      <div className="panel-elev relative z-10 flex max-h-[min(100dvh-1.5rem,38rem)] w-full max-w-md flex-col overflow-hidden rounded-none p-4">
        <div className="flex shrink-0 items-center justify-between gap-3">
          <h2 className="text-lg font-bold text-text">Log a real-world rep</h2>
          <button
            type="button"
            onClick={onClose}
            className="btn-ghost grid h-9 w-9 shrink-0 place-items-center rounded-none text-lg"
            aria-label="Close"
          >
            ×
          </button>
        </div>
        <p className="mt-0.5 shrink-0 text-xs text-muted">
          Track focused thinking you did outside the app.
        </p>
        <div className="mt-3 grid shrink-0 grid-cols-2 gap-2">
          {(Object.keys(LIFT_META) as LiftId[]).map((id) => (
            <button
              key={id}
              type="button"
              onClick={() => setLift(id)}
              className={`min-h-10 rounded-none px-3 py-1.5 text-left text-xs font-medium ${
                lift === id ? "pill-on" : "pill"
              }`}
            >
              {LIFT_META[id].name}
            </button>
          ))}
        </div>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="What did you work through?"
          className="input-dark mt-2.5 min-h-11 w-full min-w-0 shrink-0 rounded-none px-3 text-sm"
        />
        <label className="mt-2.5 shrink-0 text-xs font-medium text-muted">
          Minutes
          <input
            type="number"
            min={1}
            max={240}
            value={minutes}
            onChange={(e) => setMinutes(Number(e.target.value) || 1)}
            className="input-dark mt-1 min-h-10 w-full min-w-0 rounded-none px-3 text-sm text-text"
          />
        </label>
        <div className="mt-2.5 grid shrink-0 grid-cols-5 gap-1.5">
          {([1, 2, 3, 4, 5] as const).map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => setRpe(n)}
              className={`min-h-10 rounded-none text-xs font-medium ${
                rpe === n ? "pill-on" : "pill"
              }`}
            >
              {RPE_LABELS[n]}
            </button>
          ))}
        </div>
        <textarea
          value={note}
          onChange={(e) => setNote(e.target.value)}
          rows={2}
          placeholder="Optional note..."
          className="input-dark mt-2.5 h-14 w-full min-w-0 shrink-0 resize-none rounded-none px-3 py-2 text-sm"
        />
        <button
          type="button"
          className="btn-primary mt-3 min-h-12 w-full shrink-0 rounded-none text-base"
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
