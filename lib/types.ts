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
  rpe: Rpe;
  kind: SessionKind;
  note?: string;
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
    blurb: "Guess two steps. Watch it run.",
    how: "You get a tiny everyday setup with a few boxes and one-line rules. Guess what it looks like after two steps.",
    talk: "Say your guess out loud as you work. Then lock in and watch it simulate.",
  },
  decomposition: {
    name: "Decomposition",
    muscle: "Compound",
    blurb: "Split a real job into parts.",
    how: "You get an everyday situation. Break it into three lists: Parts, Limits, and What Could Go Wrong.",
    talk: "Talk each list out loud. Keep it short. Then lock it in.",
  },
  rebuild: {
    name: "First-Principles Rebuild",
    muscle: "Strength",
    blurb: "Explain a familiar thing from scratch.",
    how: "You get something everyone knows. Explain how it works from scratch, as if to a friend.",
    talk: "Talk the whole explanation out loud. Then compare with three short bullets.",
  },
  fermi: {
    name: "Fermi Estimation",
    muscle: "Endurance",
    blurb: "Rough numbers from simple steps.",
    how: "You get a fun everyday number. Build a three-step rough chain, then lock a low, a best, and a high.",
    talk: "Talk the chain out loud. Do not hunt for the perfect number.",
  },
};
