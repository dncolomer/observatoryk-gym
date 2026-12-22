"use client";

import { useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { withBasePath } from "@/lib/paths";
import type { LiftId } from "@/lib/types";

export default function LiftIndexPage() {
  const params = useParams<{ lift: string }>();
  const router = useRouter();
  useEffect(() => {
    router.replace(withBasePath(`/?lift=${params.lift as LiftId}`));
  }, [params.lift, router]);
  return <div className="h-[var(--gym-h)] bg-[#04080f]" />;
}
