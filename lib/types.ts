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

export const LIFT_META: Record<
  LiftId,
  {
    name: string;
    shortName: string;
    muscle: string;
    blurb: string;
    how: string;
    talk: string;
  }
> = {
  systems: {
    name: "Systems Tracing",
    shortName: "Systems",
    muscle: "Cause & Effect",
    blurb: "Predict two steps ahead, then watch it run.",
    how: "You'll see a simple everyday setup with three stations and a few plain rules. Trace how the numbers change over two steps and enter your prediction.",
    talk: "Talk through each step out loud as you work it out, then lock in your guess and watch the simulation run.",
  },
  decomposition: {
    name: "Decomposition",
    shortName: "Decomposition",
    muscle: "Structured Breakdown",
    blurb: "Break a real task into parts, limits, and risks.",
    how: "You'll get an everyday situation to organize. Break it down into three clear lists: Parts, Limits, and What Could Go Wrong.",
    talk: "Talk through each list out loud and jot down a few short items. When you finish, compare with a quick checklist.",
  },
  rebuild: {
    name: "First-Principles Rebuild",
    shortName: "First-Principles",
    muscle: "Clear Explanation",
    blurb: "Explain an everyday thing from scratch.",
    how: "You'll get something familiar from daily life. Explain how it actually works from the ground up, as if you were telling a friend.",
    talk: "Speak your explanation out loud—talking is the whole exercise. When you finish, compare with three key points.",
  },
  fermi: {
    name: "Fermi Estimation",
    shortName: "Fermi",
    muscle: "Order of Magnitude",
    blurb: "Estimate a real number in three simple steps.",
    how: "You'll get an everyday estimation question. Break it into three rough steps, then enter a low, best, and high estimate.",
    talk: "Talk your chain of reasoning out loud. Getting close in order of magnitude is the goal, not exact math.",
  },
};
