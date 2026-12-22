"use client";

import { Suspense, useCallback, useState } from "react";
import { useParams, useSearchParams } from "next/navigation";
import { DrillWizard } from "@/components/DrillWizard";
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
  if (n === 3 || n === 5 || n === 10) return n;
  return LIFT_DEFAULT_BOUND[lift];
}

export default function WorkoutPage() {
  return (
    <Suspense fallback={<p className="grid h-dvh place-items-center text-muted">Loading set…</p>}>
      <WorkoutInner />
    </Suspense>
  );
}

function WorkoutInner() {
  const params = useParams<{ lift: string; id: string }>();
  const search = useSearchParams();
  const lift = params.lift as LiftId;
  const urlBound = parseBound(search.get("bound"), lift);
  const [liveBound, setLiveBound] = useState<BoundMinutes | null>(null);
  const onStart = useCallback((b: BoundMinutes) => setLiveBound(b), []);

  if (lift === "systems") {
    const ex = getSystems(params.id);
    if (!ex) return <Missing />;
    if (!liveBound) {
      return (
        <DrillWizard
          lift={lift}
          title={ex.title}
          example={ex.example}
          initialBound={urlBound}
          onStart={onStart}
        />
      );
    }
    return <SystemsWorkout ex={ex} bound={liveBound} />;
  }
  if (lift === "decomposition") {
    const ex = getDecomp(params.id);
    if (!ex) return <Missing />;
    if (!liveBound) {
      return (
        <DrillWizard
          lift={lift}
          title={ex.title}
          example={ex.example}
          initialBound={urlBound}
          onStart={onStart}
        />
      );
    }
    return <DecompositionWorkout ex={ex} bound={liveBound} />;
  }
  if (lift === "rebuild") {
    const ex = getRebuild(params.id);
    if (!ex) return <Missing />;
    if (!liveBound) {
      return (
        <DrillWizard
          lift={lift}
          title={ex.title}
          example={ex.example}
          initialBound={urlBound}
          onStart={onStart}
        />
      );
    }
    return <RebuildWorkout ex={ex} bound={liveBound} />;
  }
  if (lift === "fermi") {
    const ex = getFermi(params.id);
    if (!ex) return <Missing />;
    if (!liveBound) {
      return (
        <DrillWizard
          lift={lift}
          title={ex.title}
          example={ex.example}
          initialBound={urlBound}
          onStart={onStart}
        />
      );
    }
    return <FermiWorkout ex={ex} bound={liveBound} />;
  }
  return <Missing />;
}

function Missing() {
  return <p className="grid h-dvh place-items-center text-muted">Set not found.</p>;
}
