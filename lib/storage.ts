import type { LogStore, SessionRecord } from "./types";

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
