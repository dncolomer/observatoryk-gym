"use client";

import Link from "next/link";
import { withBasePath } from "@/lib/paths";

export function SignalLost({ onRetry }: { onRetry: () => void }) {
  return (
    <div className="absolute inset-0 z-50 flex h-full flex-col overflow-hidden bg-[#04080f] px-4 pt-[max(0.75rem,env(safe-area-inset-top))] pb-[max(0.75rem,env(safe-area-inset-bottom))]">
      <div className="mx-auto flex h-full w-full max-w-md flex-col items-center justify-center text-center">
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-danger">
          Signal lost
        </p>
        <p className="mt-3 text-[22px] font-semibold leading-snug text-[#f2f7ff]">
          You stopped talking out loud, so this rep does not count.
        </p>
        <p className="mt-2 text-[15px] text-muted">
          Keep the energy bar alive the whole set. No stats, no streak, no daily count.
        </p>
        <button type="button" className="btn-primary mt-8 h-14 w-full rounded-none" onClick={onRetry}>
          Try Again
        </button>
        <Link
          href={withBasePath("/")}
          className="btn-ghost mt-2 flex h-14 w-full items-center justify-center rounded-none"
        >
          Back to Feed
        </Link>
      </div>
    </div>
  );
}
