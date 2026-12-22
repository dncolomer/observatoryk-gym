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
    <div className="fixed inset-0 z-40 flex items-end justify-center overflow-x-hidden bg-black/70 p-3 sm:items-center">
      <button
        type="button"
        className="absolute inset-0"
        aria-label="Dismiss"
        onClick={onClose}
      />
      <div className="card-neon safe-bottom relative z-10 max-h-[min(92dvh,40rem)] w-full max-w-md overflow-y-auto overflow-x-hidden rounded-3xl p-4 sm:p-5">
        <div className="flex items-center justify-between gap-3">
          <h2 className="font-display text-3xl tracking-wide">Log real-world rep</h2>
          <button
            type="button"
            onClick={onClose}
            className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/20 text-lg"
            aria-label="Close"
          >
            ×
          </button>
        </div>
        <p className="mt-1 text-sm text-muted">
          Debugged without AI, wrote from scratch, read a dense paper. Same log.
        </p>
        <label className="mt-4 block text-xs uppercase tracking-[0.18em] text-muted">
          Muscle
        </label>
        <div className="mt-2 grid grid-cols-2 gap-2">
          {(Object.keys(LIFT_META) as LiftId[]).map((id) => (
            <button
              key={id}
              type="button"
              onClick={() => setLift(id)}
              className={`rounded-2xl border px-3 py-2 text-left text-sm ${
                lift === id
                  ? "border-amber text-amber-hot"
                  : "border-white/15 text-white/80"
              }`}
            >
              <div className="font-semibold">{LIFT_META[id].name}</div>
              <div className="text-[11px] text-muted">{LIFT_META[id].muscle}</div>
            </button>
          ))}
        </div>
        <label className="mt-4 block text-xs uppercase tracking-[0.18em] text-muted">
          Title
        </label>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Wrote the scheduler from scratch"
          className="mt-1 w-full min-w-0 rounded-xl border border-white/15 bg-black/40 px-3 py-2 outline-none focus:border-plasma"
        />
        <div className="mt-4">
          <label className="block text-xs uppercase tracking-[0.18em] text-muted">
            Minutes
          </label>
          <input
            type="number"
            min={1}
            max={240}
            value={minutes}
            onChange={(e) => setMinutes(Number(e.target.value) || 1)}
            className="mt-1 w-full min-w-0 rounded-xl border border-white/15 bg-black/40 px-3 py-2 outline-none focus:border-plasma"
          />
        </div>
        <p className="mt-4 text-xs uppercase tracking-[0.18em] text-muted">RPE</p>
        <div className="mt-2 grid grid-cols-5 gap-1.5">
          {([1, 2, 3, 4, 5] as const).map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => setRpe(n)}
              className={`min-h-11 rounded-full border text-[11px] uppercase tracking-wide ${
                rpe === n
                  ? "border-amber bg-amber/15 text-amber-hot"
                  : "border-white/20 text-white/70"
              }`}
            >
              {RPE_LABELS[n]}
            </button>
          ))}
        </div>
        <label className="mt-4 block text-xs uppercase tracking-[0.18em] text-muted">
          Note
        </label>
        <textarea
          value={note}
          onChange={(e) => setNote(e.target.value)}
          rows={3}
          className="mt-1 w-full min-w-0 rounded-xl border border-white/15 bg-black/40 px-3 py-2 outline-none focus:border-plasma"
        />
        <button
          type="button"
          className="btn-solar mt-4 min-h-12 w-full rounded-full font-display text-2xl tracking-wide"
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
