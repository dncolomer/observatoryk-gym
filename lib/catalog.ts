import { DECOMPOSITIONS } from "@/lib/exercises/decomposition";
import { FERMIS } from "@/lib/exercises/fermi";
import { REBUILDS } from "@/lib/exercises/rebuild";
import { SYSTEMS } from "@/lib/exercises/systems";
import { FEED_COPY } from "@/lib/feedCopy";
import { SCENE_ART, type LiftId } from "@/lib/types";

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

export type FeedItem = FeedExercise & { lift: LiftId; scene: string };

function catalogRaw(lift: LiftId) {
  return lift === "systems"
    ? SYSTEMS
    : lift === "decomposition"
      ? DECOMPOSITIONS
      : lift === "rebuild"
        ? REBUILDS
        : FERMIS;
}

export function catalogFor(lift: LiftId): FeedExercise[] {
  return catalogRaw(lift).map((ex) => ({
    id: ex.id,
    title: ex.title,
    hook: FEED_COPY[ex.id] ?? ex.hook,
    example: ex.example,
  }));
}

export function interleavedFeed(): FeedItem[] {
  const buckets = LIFT_ORDER.map((lift) =>
    catalogFor(lift).map((ex) => ({ ...ex, lift })),
  );
  const out: Array<FeedExercise & { lift: LiftId }> = [];
  const max = Math.max(...buckets.map((b) => b.length));
  for (let i = 0; i < max; i++) {
    for (const bucket of buckets) {
      if (bucket[i]) out.push(bucket[i]);
    }
  }
  return out.map((ex, i) => ({
    ...ex,
    scene: SCENE_ART[i % SCENE_ART.length],
  }));
}

export function shuffleFeed(items: FeedItem[]): FeedItem[] {
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export const FEED_COUNT =
  SYSTEMS.length + DECOMPOSITIONS.length + REBUILDS.length + FERMIS.length;
