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
    blurb: "Predict two steps ahead.",
    how: "You will see a simple everyday setup with a few numbers and short rules. Trace how it changes over two steps, enter your guess, and watch it run.",
    talk: "Talk through each step out loud as you go. Your voice stays private on this device.",
  },
  decomposition: {
    name: "Decomposition",
    muscle: "Compound",
    blurb: "Break big tasks into pieces.",
    how: "You will get a familiar everyday project. Split it into three quick lists: the parts you need, your limits, and what could go wrong.",
    talk: "Say your ideas out loud first, then jot down a few short bullets.",
  },
  rebuild: {
    name: "First-Principles Rebuild",
    muscle: "Strength",
    blurb: "Explain how everyday things work.",
    how: "You will get an everyday thing everyone knows. Explain how it works from scratch, as if you were walking a curious friend through it.",
    talk: "Speak your explanation out loud, then compare it with three short key points.",
  },
  fermi: {
    name: "Fermi Estimation",
    muscle: "Endurance",
    blurb: "Estimate big numbers in steps.",
    how: "You will get a fun everyday number to estimate. Build a rough three-step chain, then lock in a low, best, and high guess.",
    talk: "Talk your rough math out loud. Getting in the right ballpark is the whole point.",
  },
};
