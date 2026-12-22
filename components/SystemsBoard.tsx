"use client";

import type { SimState, SystemsExercise } from "@/lib/exercises/systems";

export function SystemsBoard({
  ex,
  state,
  predict,
  onPredict,
  locked,
  highlight,
}: {
  ex: SystemsExercise;
  state: SimState;
  predict: SimState;
  onPredict: (id: string, value: number) => void;
  locked: boolean;
  highlight?: SimState;
}) {
  return (
    <div className="grid min-h-0 flex-1 grid-cols-3 content-center gap-2.5 sm:gap-4">
      {ex.nodes.map((node) => {
        const live = state[node.id] ?? 0;
        const guess = predict[node.id] ?? 0;
        const delta =
          highlight && highlight[node.id] !== undefined
            ? guess !== highlight[node.id]
            : false;
        return (
          <div key={node.id} className="flex min-h-0 flex-col items-center">
            <div
              className={`flex w-full flex-col items-center justify-center rounded-2xl border px-2 py-3 sm:py-5 ${
                delta
                  ? "border-danger bg-danger/10"
                  : "border-[rgba(124,200,255,0.28)] bg-surface"
              }`}
            >
              <div className="text-xs font-medium text-accent-light sm:text-sm">
                {node.label}
              </div>
              <div className="mt-1 font-mono text-2xl font-bold leading-none text-text sm:text-3xl">
                {live}
              </div>
            </div>
            {!locked && (
              <label className="mt-2 flex w-full flex-col items-center text-xs text-muted">
                <span>Step 2 guess</span>
                <input
                  type="number"
                  value={Number.isFinite(guess) ? guess : 0}
                  onChange={(e) => onPredict(node.id, Number(e.target.value))}
                  className="input-dark mt-1.5 h-11 w-full max-w-[5.5rem] rounded-xl text-center font-mono text-base font-semibold text-accent-ice"
                />
              </label>
            )}
          </div>
        );
      })}
    </div>
  );
}
