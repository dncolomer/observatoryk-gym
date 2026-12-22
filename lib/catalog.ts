import { DECOMPOSITIONS } from "@/lib/exercises/decomposition";
import { FERMIS } from "@/lib/exercises/fermi";
import { REBUILDS } from "@/lib/exercises/rebuild";
import { SYSTEMS } from "@/lib/exercises/systems";
import { LIFT_META, type LiftId } from "@/lib/types";

export const LIFT_ORDER: LiftId[] = [
  "systems",
  "decomposition",
  "rebuild",
  "fermi",
];

export type FeedExercise = {
  id: string;
  title: string;
  hook: string;
  example: string;
};

const HOOKS: Record<string, string> = {
  "coffee-line": "Predict the coffee queue after two minutes.",
  "water-tanks": "Predict how the three tanks share water.",
  "traffic-lights": "Predict the three lights after two minutes.",
  "home-loop": "Predict sun, battery, and AC after two ticks.",
  "dinner-30": "Sort what to handle first for a 30-person dinner.",
  "move-weekend": "Sort a weekend apartment move into first, next, skip.",
  "morning-routine": "Sort a late weekday morning into first, next, skip.",
  "weekend-workshop": "Sort a weekend workshop into first, next, skip.",
  "hotel-checkin": "Rethink a hotel check-in from scratch.",
  thermostat: "Rethink how a room stays warm, from scratch.",
  bicycle: "Rethink how a bicycle stays upright.",
  "anc-headphones": "Rethink noise-cancelling from scratch.",
  "berlin-pianos": "Estimate how many pianos exist in Berlin.",
  "madrid-coffee": "Estimate cups of coffee sold in Madrid today.",
  "city-haircuts": "Estimate haircuts in your city this week.",
  "tennis-bus": "Estimate tennis balls that would fill a bus.",
};

export function catalogFor(lift: LiftId): FeedExercise[] {
  const raw =
    lift === "systems"
      ? SYSTEMS
      : lift === "decomposition"
        ? DECOMPOSITIONS
        : lift === "rebuild"
          ? REBUILDS
          : FERMIS;
  return raw.map((ex) => ({
    id: ex.id,
    title: ex.title,
    hook: HOOKS[ex.id] ?? LIFT_META[lift].blurb,
    example: ex.example,
  }));
}
