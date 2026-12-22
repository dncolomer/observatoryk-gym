import { LIFT_ORDER } from "./catalog";
import type { LiftId, LogStore, SessionRecord } from "./types";

const KEY = "ok-gym-log-v1";

const empty = (): LogStore => ({ version: 1, sessions: [] });

export function loadLog(): LogStore {
  if (typeof window === "undefined") return empty();
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return empty();
    const parsed = JSON.parse(raw) as LogStore;
    if (parsed.version !== 1 || !Array.isArray(parsed.sessions)) return empty();
    return parsed;
  } catch {
    return empty();
  }
}

export function saveLog(store: LogStore): void {
  window.localStorage.setItem(KEY, JSON.stringify(store));
}

export function addSession(record: SessionRecord): LogStore {
  const store = loadLog();
  store.sessions.unshift(record);
  saveLog(store);
  return store;
}

export function clearLog(): LogStore {
  const store = empty();
  saveLog(store);
  return store;
}

export function exportLogJson(): string {
  return JSON.stringify(loadLog(), null, 2);
}

export function importLogJson(raw: string): LogStore {
  const parsed = JSON.parse(raw) as LogStore;
  if (parsed.version !== 1 || !Array.isArray(parsed.sessions)) {
    throw new Error("Unrecognized backup format");
  }
  saveLog(parsed);
  return parsed;
}

export function startOfWeek(d = new Date()): Date {
  const copy = new Date(d);
  const day = copy.getDay();
  const diff = day === 0 ? 6 : day - 1;
  copy.setHours(0, 0, 0, 0);
  copy.setDate(copy.getDate() - diff);
  return copy;
}

export function weekStats(sessions: SessionRecord[], now: Date) {
  const start = startOfWeek(now).getTime();
  const week = sessions.filter((s) => new Date(s.at).getTime() >= start);
  const minutes = week.reduce((acc, s) => acc + s.durationMin, 0);
  const byLift = {
    systems: 0,
    decomposition: 0,
    rebuild: 0,
    fermi: 0,
  } as Record<SessionRecord["lift"], number>;
  for (const s of week) byLift[s.lift] += s.durationMin;
  return { minutes, count: week.length, byLift, week };
}

function localDay(iso: string): string {
  const d = new Date(iso);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function todayKey(now = new Date()): string {
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
}

function shiftDay(key: string, delta: number): string {
  const [y, m, d] = key.split("-").map(Number);
  const dt = new Date(y, m - 1, d + delta);
  return `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, "0")}-${String(dt.getDate()).padStart(2, "0")}`;
}

export type LiftBreakdown = {
  lift: LiftId;
  sets: number;
  minutes: number;
  share: number;
};

export type ThinkingStats = {
  totalSets: number;
  totalMinutes: number;
  streak: number;
  bestStreak: number;
  activeDays: number;
  byLift: LiftBreakdown[];
  recent: SessionRecord[];
  voiceReps: number;
  avgTalk: number;
  voiceRatio: number;
};

export function thinkingStats(sessions: SessionRecord[], now = new Date()): ThinkingStats {
  const totalSets = sessions.length;
  const totalMinutes = sessions.reduce((acc, s) => acc + s.durationMin, 0);
  const counts: Record<LiftId, { sets: number; minutes: number }> = {
    systems: { sets: 0, minutes: 0 },
    decomposition: { sets: 0, minutes: 0 },
    rebuild: { sets: 0, minutes: 0 },
    fermi: { sets: 0, minutes: 0 },
  };
  for (const s of sessions) {
    counts[s.lift].sets += 1;
    counts[s.lift].minutes += s.durationMin;
  }
  const byLift: LiftBreakdown[] = LIFT_ORDER.map((lift) => ({
    lift,
    sets: counts[lift].sets,
    minutes: counts[lift].minutes,
    share: totalSets === 0 ? 0 : Math.round((counts[lift].sets / totalSets) * 100),
  }));

  const days = new Set(sessions.map((s) => localDay(s.at)));
  let streak = 0;
  let cursor = todayKey(now);
  if (!days.has(cursor)) cursor = shiftDay(cursor, -1);
  while (days.has(cursor)) {
    streak += 1;
    cursor = shiftDay(cursor, -1);
  }

  const sortedDays = [...days].sort();
  let bestStreak = 0;
  let run = 0;
  let prev: string | null = null;
  for (const d of sortedDays) {
    if (prev && shiftDay(prev, 1) === d) run += 1;
    else run = 1;
    bestStreak = Math.max(bestStreak, run);
    prev = d;
  }

  const voiceSessions = sessions.filter((s) => s.thinkingOutLoud);
  const avgTalk =
    voiceSessions.length === 0
      ? 0
      : Math.round(
          voiceSessions.reduce((acc, s) => acc + (s.talkingPct ?? 0), 0) /
            voiceSessions.length,
        );

  return {
    totalSets,
    totalMinutes,
    streak,
    bestStreak,
    activeDays: days.size,
    byLift,
    recent: sessions.slice(0, 4),
    voiceReps: voiceSessions.length,
    avgTalk,
    voiceRatio: totalSets === 0 ? 0 : Math.round((voiceSessions.length / totalSets) * 100),
  };
}

export { localDay, todayKey };
