"use client";

import { Suspense } from "react";
import { useParams } from "next/navigation";
import { LiftPicker } from "@/components/LiftPicker";
import type { LiftId } from "@/lib/types";

const LIFTS: LiftId[] = ["systems", "decomposition", "rebuild", "fermi"];

export default function LiftIndexPage() {
  return (
    <Suspense fallback={<p className="grid h-dvh place-items-center text-muted">Loading lift…</p>}>
      <LiftInner />
    </Suspense>
  );
}

function LiftInner() {
  const params = useParams<{ lift: string }>();
  const lift = params.lift as LiftId;
  if (!LIFTS.includes(lift)) {
    return (
      <p className="p-8 text-center text-muted">Unknown lift.</p>
    );
  }
  return <LiftPicker lift={lift} />;
}
