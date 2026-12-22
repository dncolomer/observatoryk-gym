const KEY = "ok-gym-guest-day-v1";
const FREE_CAP = 3;

function todayKey(now = new Date()): string {
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
}

export function guestCompletesToday(now = new Date()): number {
  if (typeof window === "undefined") return 0;
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return 0;
    const parsed = JSON.parse(raw) as { date?: string; count?: number };
    if (parsed.date !== todayKey(now)) return 0;
    return Number(parsed.count) || 0;
  } catch {
    return 0;
  }
}

export function guestCanStart(now = new Date()): boolean {
  return guestCompletesToday(now) < FREE_CAP;
}

export function incrementGuestComplete(now = new Date()): number {
  const date = todayKey(now);
  const count = guestCompletesToday(now) + 1;
  window.localStorage.setItem(KEY, JSON.stringify({ date, count }));
  return count;
}

export const GUEST_FREE_CAP = FREE_CAP;
