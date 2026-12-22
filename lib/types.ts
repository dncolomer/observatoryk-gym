export type LiftId =
  | "systems"
  | "decomposition"
  | "rebuild"
  | "fermi";

export type SessionKind = "in-app" | "real-world";

export type Rpe = 1 | 2 | 3 | 4 | 5;

export type BoundMinutes = 5 | 10 | 15;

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
  { name: string; muscle: string; blurb: string }
> = {
  systems: {
    name: "Systems Tracing",
    muscle: "Conditioning",
    blurb: "Hold a small machine in your head. Step it twice. Check the delta.",
  },
  decomposition: {
    name: "Decomposition",
    muscle: "Compound",
    blurb: "Cut a messy system into parts, constraints, and failure modes.",
  },
  rebuild: {
    name: "First-Principles Rebuild",
    muscle: "Strength",
    blurb: "Rebuild a mechanism from a blank slate. Then inspect the gaps.",
  },
  fermi: {
    name: "Fermi Estimation",
    muscle: "Endurance",
    blurb: "Bracket an unknown. Write the chain. Lock a low, best, and high.",
  },
};
