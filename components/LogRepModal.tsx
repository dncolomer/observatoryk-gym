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
    <div className="fixed inset-0 z-40 flex h-dvh max-h-dvh items-center justify-center overflow-hidden bg-black/70 p-3">
      <button
        type="button"
        className="absolute inset-0"
        aria-label="Dismiss"
        onClick={onClose}
      />
      <div className="card-neon relative z-10 flex max-h-[min(100dvh-1.5rem,36rem)] w-full max-w-md flex-col overflow-hidden rounded-3xl p-3">
        <div className="flex shrink-0 items-center justify-between gap-3">
          <h2 className="font-display text-2xl tracking-wide">Log a real-world rep</h2>
          <button
            type="button"
            onClick={onClose}
            className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/20 text-lg"
            aria-label="Close"
          >
            ×
          </button>
        </div>
        <p className="mt-0.5 shrink-0 text-xs text-muted">
          Thinking you did outside the app. Same log.
        </p>
        <div className="mt-2 grid shrink-0 grid-cols-2 gap-1.5">
          {(Object.keys(LIFT_META) as LiftId[]).map((id) => (
            <button
              key={id}
              type="button"
              onClick={() => setLift(id)}
              className={`rounded-xl border px-2 py-1.5 text-left text-xs ${
                lift === id
                  ? "border-amber text-amber-hot"
                  : "border-white/15 text-white/80"
              }`}
            >
              <div className="font-semibold leading-tight">{LIFT_META[id].name}</div>
            </button>
          ))}
        </div>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Title"
          className="mt-2 w-full min-w-0 shrink-0 rounded-xl border border-white/15 bg-black/40 px-3 py-2 text-sm outline-none focus:border-plasma"
        />
        <div className="mt-2 flex shrink-0 gap-2">
          <label className="flex-1 text-[10px] uppercase tracking-[0.14em] text-muted">
            Minutes
            <input
              type="number"
              min={1}
              max={240}
              value={minutes}
              onChange={(e) => setMinutes(Number(e.target.value) || 1)}
              className="mt-1 w-full min-w-0 rounded-xl border border-white/15 bg-black/40 px-3 py-2 text-sm outline-none focus:border-plasma"
            />
          </label>
        </div>
        <div className="mt-2 grid shrink-0 grid-cols-5 gap-1">
          {([1, 2, 3, 4, 5] as const).map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => setRpe(n)}
              className={`min-h-9 rounded-full border text-[10px] uppercase ${
                rpe === n
                  ? "border-amber bg-amber/15 text-amber-hot"
                  : "border-white/20 text-white/70"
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
          placeholder="Note"
          className="mt-2 h-14 w-full min-w-0 shrink-0 resize-none rounded-xl border border-white/15 bg-black/40 px-3 py-2 text-sm outline-none focus:border-plasma"
        />
        <button
          type="button"
          className="btn-solar mt-2 min-h-11 w-full shrink-0 rounded-full font-display text-2xl tracking-wide"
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
