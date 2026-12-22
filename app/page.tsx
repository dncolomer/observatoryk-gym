"use client";

import { Suspense } from "react";
import { HomeFloor } from "@/components/HomeFloor";

export default function Home() {
  return (
    <Suspense fallback={<div className="h-[var(--gym-h)] bg-[#04080f]" />}>
      <HomeFloor />
    </Suspense>
  );
}
