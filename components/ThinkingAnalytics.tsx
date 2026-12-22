"use client";

import { LiftIcon, LIFT_BADGE } from "@/components/LiftIcon";
import { ShareButtons } from "@/components/ShareButtons";
import { useGym } from "@/components/GymProvider";
import { drawAnalyticsCard } from "@/lib/shareCard";
import { thinkingStats } from "@/lib/storage";

export function ThinkingAnalytics({ onClose }: { onClose: () => void }) {
  const { store, signOut } = useGym();
  const stats = thinkingStats(store.sessions);

  return (
    <div
      className="absolute inset-0 z-50 flex h-[var(--gym-h)] max-h-[var(--gym-h)] flex-col overflow-hidden bg-[#04080f] px-4 pt-[max(0.55rem,env(safe-area-inset-top))] pb-[max(0.55rem,env(safe-area-inset-bottom))]"
      data-analytics="thinking"
    >
      <header className="flex h-11 shrink-0 items-center justify-between gap-2">
        <p className="text-[15px] font-semibold tracking-tight text-[#f2f7ff]">
          Thinking Analytics
        </p>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => void signOut()}
            className="btn-ghost h-11 px-3 text-[12px] font-semibold"
          >
            Sign Out
          </button>
          <button
            type="button"
            onClick={onClose}
            className="btn-ghost grid h-11 w-11 place-items-center rounded-none text-xl"
            aria-label="Close stats"
          >
            ×
          </button>
        </div>
      </header>

      <div className="mt-2 grid shrink-0 grid-cols-3 gap-1.5">
        <StatCell label="Streak" value={`${stats.streak}d`} hint={`best ${stats.bestStreak}`} />
        <StatCell label="Voice" value={String(stats.voiceReps)} hint={`${stats.avgTalk}% avg`} />
        <StatCell label="Talk ratio" value={`${stats.voiceRatio}%`} />
      </div>

      <p className="mt-3 shrink-0 text-[10px] font-semibold uppercase tracking-[0.16em] text-accent-light">
        By exercise type
      </p>
      <div className="mt-1.5 flex min-h-0 flex-[1.05] flex-col justify-between gap-1 overflow-hidden">
        {stats.byLift.map((row) => (
          <div
            key={row.lift}
            className="flex min-h-0 flex-1 flex-col justify-center rounded-none border border-sky-300/25 bg-surface px-2.5 py-1"
          >
            <div className="flex items-center gap-2">
              <LiftIcon lift={row.lift} className="h-[16px] w-[16px] text-accent-ice" />
              <p className="min-w-0 flex-1 truncate text-[11px] font-semibold uppercase tracking-[0.08em] text-[#f2f7ff]">
                {LIFT_BADGE[row.lift]}
              </p>
              <p className="font-mono text-[11px] tabular-nums text-accent-ice">
                {row.sets} · {row.share}%
              </p>
            </div>
            <div className="mt-1 h-1.5 w-full overflow-hidden rounded-none border border-[#5aaeff]/40 bg-[#071018]">
              <div
                className="h-full rounded-none bg-accent"
                style={{ width: `${Math.max(row.share, row.sets ? 6 : 0)}%` }}
              />
            </div>
          </div>
        ))}
      </div>

      <p className="mt-2 shrink-0 text-[10px] font-semibold uppercase tracking-[0.16em] text-accent-light">
        Recent
      </p>
      <div className="mt-1 flex min-h-0 flex-1 flex-col gap-1 overflow-hidden">
        {stats.recent.length === 0 ? (
          <p className="rounded-none border border-sky-300/25 px-3 py-2 text-[13px] text-muted">
            No sets yet.
          </p>
        ) : (
          stats.recent.map((s) => (
            <div
              key={s.id}
              className="flex min-h-9 items-center gap-2 rounded-none border border-sky-300/25 bg-surface px-2.5"
            >
              <LiftIcon lift={s.lift} className="h-4 w-4 shrink-0 text-accent-ice" />
              <p className="min-w-0 flex-1 truncate text-[13px] font-medium text-[#f2f7ff]">
                {s.title}
              </p>
              <p className="shrink-0 font-mono text-[10px] tabular-nums text-muted">
                {s.thinkingOutLoud ? `Voice · ${s.talkingPct ?? 0}%` : "Silent"}
              </p>
            </div>
          ))
        )}
      </div>

      <div className="mt-2 shrink-0">
        <ShareButtons
          tweet={`Thinking Gym: ${stats.totalSets} reps, ${stats.streak} day streak, ${stats.voiceReps} Think Out Loud (${stats.avgTalk}% avg talking). https://observatory-k.com`}
          filename="observatory-k-analytics.png"
          makeCanvas={() =>
            drawAnalyticsCard({
              totalReps: stats.totalSets,
              streak: stats.streak,
              voiceReps: stats.voiceReps,
              avgTalk: stats.avgTalk,
              bars: stats.byLift.map((b) => ({
                label: LIFT_BADGE[b.lift],
                share: b.share,
              })),
            })
          }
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
      <p className="font-mono text-[20px] font-bold leading-none tabular-nums text-[#f2f7ff]">
        {value}
      </p>
      <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-muted">
        {label}
        {hint ? ` · ${hint}` : ""}
      </p>
    </div>
  );
}
