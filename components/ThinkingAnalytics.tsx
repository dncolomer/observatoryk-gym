"use client";

import { useRef } from "react";
import { LiftIcon, LIFT_BADGE } from "@/components/LiftIcon";
import { useGym } from "@/components/GymProvider";
import { exportLogJson, thinkingStats } from "@/lib/storage";

export function ThinkingAnalytics({ onClose }: { onClose: () => void }) {
  const { store, importJson } = useGym();
  const stats = thinkingStats(store.sessions);
  const fileRef = useRef<HTMLInputElement>(null);

  const exportJson = () => {
    const blob = new Blob([exportLogJson()], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "thinking-gym-log.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div
      className="absolute inset-0 z-50 flex h-[var(--gym-h)] max-h-[var(--gym-h)] flex-col overflow-hidden bg-[#04080f] px-4 pt-[max(0.55rem,env(safe-area-inset-top))] pb-[max(0.55rem,env(safe-area-inset-bottom))]"
      data-analytics="thinking"
    >
      <header className="flex h-11 shrink-0 items-center justify-between">
        <p className="text-[15px] font-semibold tracking-tight text-[#f2f7ff]">
          Thinking Analytics
        </p>
        <button
          type="button"
          onClick={onClose}
          className="btn-ghost grid h-11 w-11 place-items-center rounded-none text-xl"
          aria-label="Close stats"
        >
          ×
        </button>
      </header>

      <div className="mt-2 grid shrink-0 grid-cols-3 gap-1.5">
        <StatCell label="Sets" value={String(stats.totalSets)} />
        <StatCell label="Minutes" value={String(stats.totalMinutes)} />
        <StatCell
          label="Streak"
          value={`${stats.streak}d`}
          hint={`${stats.activeDays} active`}
        />
      </div>

      <p className="mt-3 shrink-0 text-[10px] font-semibold uppercase tracking-[0.16em] text-accent-light">
        By exercise type
      </p>
      <div className="mt-1.5 flex min-h-0 flex-[1.15] flex-col justify-between gap-1.5 overflow-hidden">
        {stats.byLift.map((row) => (
          <div
            key={row.lift}
            className="flex min-h-0 flex-1 flex-col justify-center rounded-none border border-sky-300/25 bg-surface px-2.5 py-1.5"
          >
            <div className="flex items-center gap-2">
              <LiftIcon lift={row.lift} className="h-[18px] w-[18px] text-accent-ice" />
              <p className="min-w-0 flex-1 truncate text-[12px] font-semibold uppercase tracking-[0.08em] text-[#f2f7ff]">
                {LIFT_BADGE[row.lift]}
              </p>
              <p className="font-mono text-[11px] tabular-nums text-accent-ice">
                {row.sets} · {row.minutes}m · {row.share}%
              </p>
            </div>
            <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-none border border-[#5aaeff]/40 bg-[#071018]">
              <div
                className="h-full rounded-none bg-accent"
                style={{ width: `${Math.max(row.share, row.sets ? 6 : 0)}%` }}
              />
            </div>
          </div>
        ))}
      </div>

      <p className="mt-3 shrink-0 text-[10px] font-semibold uppercase tracking-[0.16em] text-accent-light">
        Recent activity
      </p>
      <div className="mt-1.5 flex min-h-0 flex-1 flex-col gap-1 overflow-hidden">
        {stats.recent.length === 0 ? (
          <p className="rounded-none border border-sky-300/25 px-3 py-2 text-[13px] text-muted">
            No sets yet. Finish one to see it here.
          </p>
        ) : (
          stats.recent.map((s) => (
            <div
              key={s.id}
              className="flex min-h-10 items-center gap-2 rounded-none border border-sky-300/25 bg-surface px-2.5"
            >
              <LiftIcon lift={s.lift} className="h-4 w-4 shrink-0 text-accent-ice" />
              <p className="min-w-0 flex-1 truncate text-[13px] font-medium text-[#f2f7ff]">
                {s.title}
              </p>
              <p className="shrink-0 font-mono text-[11px] tabular-nums text-muted">
                {s.durationMin}m
              </p>
            </div>
          ))
        )}
      </div>

      <div className="mt-2 grid shrink-0 grid-cols-2 gap-2">
        <button
          type="button"
          onClick={exportJson}
          className="btn-ghost h-12 rounded-none text-sm font-semibold"
        >
          Export JSON
        </button>
        <button
          type="button"
          onClick={() => fileRef.current?.click()}
          className="btn-ghost h-12 rounded-none text-sm font-semibold"
        >
          Import JSON
        </button>
        <input
          ref={fileRef}
          type="file"
          accept="application/json"
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (!file) return;
            void file.text().then((raw) => importJson(raw));
            e.target.value = "";
          }}
        />
      </div>
    </div>
  );
}

function StatCell({
  label,
  value,
  hint,
}: {
  label: string;
  value: string;
  hint?: string;
}) {
  return (
    <div className="rounded-none border border-sky-300/25 bg-surface px-2 py-2 text-center">
      <p className="font-mono text-[22px] font-bold leading-none tabular-nums text-[#f2f7ff]">
        {value}
      </p>
      <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-muted">
        {label}
        {hint ? ` · ${hint}` : ""}
      </p>
    </div>
  );
}
