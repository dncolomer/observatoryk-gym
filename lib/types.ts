export type LiftId =
  | "systems"
  | "decomposition"
  | "rebuild"
  | "fermi";

export type SessionKind = "in-app" | "real-world";

export type Rpe = 1 | 2 | 3 | 4 | 5;

export type BoundMinutes = 3 | 5 | 10;

export type SessionRecord = {
  id: string;
  at: string;
  lift: LiftId;
  exerciseId: string;
  title: string;
  durationMin: number;
  durationSeconds?: number;
  rpe: Rpe;
  kind: SessionKind;
  note?: string;
  thinkingOutLoud?: boolean;
  talkingPct?: number | null;
  synced?: boolean;
};

export type LogStore = {
  version: 1;
  sessions: SessionRecord[];
};

export const RPE_LABELS: Record<Rpe, string> = {
  1: "Light",
  2: "Steady",
  3: "Solid",
  4: "Heavy",
  5: "Max",
};

export const LIFT_ART: Record<LiftId, string> = {
  systems: "/cards/systems-tracing.jpg",
  decomposition: "/cards/decomposition.jpg",
  rebuild: "/cards/first-principles.jpg",
  fermi: "/cards/fermi-estimation.jpg",
};

export const SCENE_ART = [
  "/cards/systems-tracing.jpg",
  "/cards/decomposition.jpg",
  "/cards/first-principles.jpg",
  "/cards/fermi-estimation.jpg",
  "/cards/scene-05-library.jpg",
  "/cards/scene-06-transit.jpg",
  "/cards/scene-07-acoustics.jpg",
  "/cards/scene-08-maritime.jpg",
  "/cards/scene-09-conservatory.jpg",
  "/cards/scene-10-clocktower.jpg",
] as const;

export const LIFT_CATEGORY: Record<
  LiftId,
  "systems-tracing" | "decomposition" | "first-principles" | "fermi-estimation"
> = {
  systems: "systems-tracing",
  decomposition: "decomposition",
  rebuild: "first-principles",
  fermi: "fermi-estimation",
};

export const CATEGORY_LIFT: Record<string, LiftId> = {
  "systems-tracing": "systems",
  decomposition: "decomposition",
  "first-principles": "rebuild",
  "fermi-estimation": "fermi",
};

export const LIFT_META: Record<
  LiftId,
  {
    name: string;
    muscle: string;
    blurb: string;
    how: string;
    talk: string;
  }
> = {
  systems: {
    name: "Systems Tracing",
    muscle: "Conditioning",
    blurb: "Guess two steps.",
    how: "See a tiny everyday setup. Thumb the numbers to guess where it lands after two steps. Talk it out.",
    talk: "Say your guess out loud. Then lock it in and watch it run.",
  },
  decomposition: {
    name: "Decomposition",
    muscle: "Compound",
    blurb: "Break it down.",
    how: "A real job, one card at a time. Swipe or tap First, Next, or Skip. Talk it through.",
    talk: "Say why as you sort. No typing.",
  },
  rebuild: {
    name: "First-Principles Rebuild",
    muscle: "Strength",
    blurb: "Explain from scratch.",
    how: "Tap habits to strip them. Then tap 3 essentials to rebuild. Talk out loud about why.",
    talk: "Talk it through like you are telling a friend.",
  },
  fermi: {
    name: "Fermi Estimation",
    muscle: "Endurance",
    blurb: "Rough it out.",
    how: "Guess a big everyday number. Scrub the fat slider with your thumb while you talk the math.",
    talk: "Ballpark is enough. Then lock it in.",
  },
};
