import type { BoundMinutes, LiftId } from "./types";

const QUIET_KEY = "ok-gym-quiet";
const SKIP_INTRO_KEY = "ok-gym-skip-intro";

function boundKey(lift: LiftId) {
  return `ok-gym-bound-${lift}`;
}

export const LIFT_DEFAULT_BOUND: Record<LiftId, BoundMinutes> = {
  systems: 3,
  decomposition: 5,
  rebuild: 5,
  fermi: 5,
};

export function loadBound(lift: LiftId): BoundMinutes {
  if (typeof window === "undefined") return LIFT_DEFAULT_BOUND[lift];
  const n = Number(window.localStorage.getItem(boundKey(lift)));
  if (n === 3 || n === 5 || n === 10) return n;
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

export function loadSkipIntro(): boolean {
  if (typeof window === "undefined") return false;
  return window.localStorage.getItem(SKIP_INTRO_KEY) === "1";
}

export function saveSkipIntro(skip = true): void {
  if (skip) window.localStorage.setItem(SKIP_INTRO_KEY, "1");
  else window.localStorage.removeItem(SKIP_INTRO_KEY);
}
