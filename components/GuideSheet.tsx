"use client";

import { LIFT_META, type LiftId } from "@/lib/types";

export function GuideSheet({
  lift,
  example,
  onClose,
}: {
  lift: LiftId;
  example: string;
  onClose: () => void;
}) {
  const meta = LIFT_META[lift];
  return (
    <div className="absolute inset-0 z-40 flex flex-col justify-end bg-[#04080f]/70">
      <button type="button" className="flex-1" aria-label="Dismiss guide" onClick={onClose} />
      <div className="shrink-0 rounded-t-3xl border-t border-[rgba(124,200,255,0.28)] bg-[#070e18] px-5 pb-[max(1rem,env(safe-area-inset-bottom))] pt-4">
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-accent-light">
          {meta.name}
        </p>
        <p className="mt-2 text-[17px] font-semibold leading-snug text-[#f2f7ff]">{meta.how}</p>
        <p className="mt-2 text-[16px] leading-snug text-[#c7daf0]">{example}</p>
        <button
          type="button"
          className="btn-primary mt-4 h-14 w-full rounded-full text-base"
          onClick={onClose}
        >
          Got it
        </button>
      </div>
    </div>
  );
}
