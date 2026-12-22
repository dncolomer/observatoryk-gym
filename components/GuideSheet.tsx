"use client";

export function GuideSheet({ onClose }: { onClose: () => void }) {
  return (
    <div className="absolute inset-0 z-50 flex h-[var(--gym-h)] max-h-[var(--gym-h)] flex-col overflow-hidden bg-[#04080f]/80">
      <button type="button" className="min-h-12 flex-1" aria-label="Close guide" onClick={onClose} />
      <div className="shrink-0 rounded-none border-t border-[#5aaeff]/40 bg-[#070e18] px-5 pb-[max(1rem,env(safe-area-inset-bottom))] pt-4">
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-accent-light">
          Thinking Gym
        </p>
        <p className="mt-2 text-[17px] font-semibold leading-snug text-[#f2f7ff]">
          Four ways to train how you think. Thumb only. No quizzes.
        </p>
        <ul className="mt-3 space-y-1.5 text-[14px] leading-snug text-[#d7e6f8]">
          <li>Systems Tracing: guess two steps of a tiny queue.</li>
          <li>Decomposition: sort a messy job First, Next, Skip.</li>
          <li>First-Principles: strip habits, keep three blocks.</li>
          <li>Fermi Estimation: land a number on a power of ten.</li>
        </ul>
        <p className="mt-3 text-[14px] leading-snug text-[#d7e6f8]">
          Think Out Loud keeps an energy bar alive while you talk. We store talking % with the
          set. Silent Mode has no mic and no bar.
        </p>
        <p className="mt-2 text-[14px] leading-snug text-[#d7e6f8]">
          Three free drills a day without an account. Daily streaks and full analytics unlock
          with a free sign-in.
        </p>
        <button
          type="button"
          className="btn-primary mt-4 h-14 w-full rounded-none text-base"
          onClick={onClose}
        >
          Close
        </button>
      </div>
    </div>
  );
}
