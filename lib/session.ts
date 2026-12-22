import type { BoundMinutes, LiftId } from "./types";

const QUIET_KEY = "ok-gym-quiet";

function boundKey(lift: LiftId) {
  return `ok-gym-bound-${lift}`;
}

export const LIFT_DEFAULT_BOUND: Record<LiftId, BoundMinutes> = {
  systems: 5,
  decomposition: 10,
  rebuild: 10,
  fermi: 15,
};

export function loadBound(lift: LiftId): BoundMinutes {
  if (typeof window === "undefined") return LIFT_DEFAULT_BOUND[lift];
  const n = Number(window.localStorage.getItem(boundKey(lift)));
  if (n === 5 || n === 10 || n === 15) return n;
  return LIFT_DEFAULT_BOUND[lift];
}

export function saveBound(lift: LiftId, m: BoundMinutes): void {
  window.localStorage.setItem(boundKey(lift), String(m));
}

export function loggedMinutes(startedAt: number): number {
  const min = (Date.now() - startedAt) / 60000;
  if (min < 0.5) return 1;
  return Math.max(1, Math.round(min));
}

export function loadQuiet(): boolean {
  if (typeof window === "undefined") return false;
  return window.localStorage.getItem(QUIET_KEY) === "1";
}

export function saveQuiet(quiet: boolean): void {
  window.localStorage.setItem(QUIET_KEY, quiet ? "1" : "0");
}
