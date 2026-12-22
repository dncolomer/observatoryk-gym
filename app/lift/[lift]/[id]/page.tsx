"use client";

import { Suspense, useCallback, useState } from "react";
import { useParams, useSearchParams } from "next/navigation";
import { CountdownGate } from "@/components/CountdownGate";
import { DecompositionWorkout, FermiWorkout, RebuildWorkout } from "@/components/workouts/TextWorkouts";
import { SystemsWorkout } from "@/components/workouts/SystemsWorkout";
import { getDecomp } from "@/lib/exercises/decomposition";
import { getFermi } from "@/lib/exercises/fermi";
import { getRebuild } from "@/lib/exercises/rebuild";
import { getSystems } from "@/lib/exercises/systems";
import type { BoundMinutes, LiftId } from "@/lib/types";

export default function WorkoutPage() {
  return (
    <Suspense fallback={<p className="grid h-[var(--gym-h)] place-items-center text-muted">Loading set…</p>}>
      <WorkoutInner />
    </Suspense>
  );
}

function WorkoutInner() {
  const params = useParams<{ lift: string; id: string }>();
  const search = useSearchParams();
  const lift = params.lift as LiftId;
  const voiceOn = search.get("voice") === "1";
  const [liveBound, setLiveBound] = useState<BoundMinutes | null>(null);
  const onStart = useCallback((b: BoundMinutes) => setLiveBound(b), []);

  if (!liveBound) {
    return <CountdownGate lift={lift} onStart={onStart} />;
  }

  if (lift === "systems") {
    const ex = getSystems(params.id);
    if (!ex) return <Missing />;
    return <SystemsWorkout ex={ex} bound={liveBound} voiceOn={voiceOn} />;
  }
  if (lift === "decomposition") {
    const ex = getDecomp(params.id);
    if (!ex) return <Missing />;
    return <DecompositionWorkout ex={ex} bound={liveBound} voiceOn={voiceOn} />;
  }
  if (lift === "rebuild") {
    const ex = getRebuild(params.id);
    if (!ex) return <Missing />;
    return <RebuildWorkout ex={ex} bound={liveBound} voiceOn={voiceOn} />;
  }
  if (lift === "fermi") {
    const ex = getFermi(params.id);
    if (!ex) return <Missing />;
    return <FermiWorkout ex={ex} bound={liveBound} voiceOn={voiceOn} />;
  }
  return <Missing />;
}

function Missing() {
  return <p className="grid h-[var(--gym-h)] place-items-center text-muted">Set not found.</p>;
}
