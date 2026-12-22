"use client";

import { Suspense } from "react";
import { useParams, useSearchParams } from "next/navigation";
import { DecompositionWorkout, FermiWorkout, RebuildWorkout } from "@/components/workouts/TextWorkouts";
import { SystemsWorkout } from "@/components/workouts/SystemsWorkout";
import { getDecomp } from "@/lib/exercises/decomposition";
import { getFermi } from "@/lib/exercises/fermi";
import { getRebuild } from "@/lib/exercises/rebuild";
import { getSystems } from "@/lib/exercises/systems";
import { LIFT_DEFAULT_BOUND } from "@/lib/session";
import type { BoundMinutes, LiftId } from "@/lib/types";

function parseBound(raw: string | null, lift: LiftId): BoundMinutes {
  const n = Number(raw);
  if (n === 5 || n === 10 || n === 15) return n;
  return LIFT_DEFAULT_BOUND[lift];
}

export default function WorkoutPage() {
  return (
    <Suspense fallback={<p className="p-8 text-center text-muted">Loading set…</p>}>
      <WorkoutInner />
    </Suspense>
  );
}

function WorkoutInner() {
  const params = useParams<{ lift: string; id: string }>();
  const search = useSearchParams();
  const lift = params.lift as LiftId;
  const bound = parseBound(search.get("bound"), lift);

  if (lift === "systems") {
    const ex = getSystems(params.id);
    if (!ex) return <Missing />;
    return <SystemsWorkout ex={ex} bound={bound} />;
  }
  if (lift === "decomposition") {
    const ex = getDecomp(params.id);
    if (!ex) return <Missing />;
    return <DecompositionWorkout ex={ex} bound={bound} />;
  }
  if (lift === "rebuild") {
    const ex = getRebuild(params.id);
    if (!ex) return <Missing />;
    return <RebuildWorkout ex={ex} bound={bound} />;
  }
  if (lift === "fermi") {
    const ex = getFermi(params.id);
    if (!ex) return <Missing />;
    return <FermiWorkout ex={ex} bound={bound} />;
  }
  return <Missing />;
}

function Missing() {
  return <p className="p-8 text-center text-muted">Set not found.</p>;
}
