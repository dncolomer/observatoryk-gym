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
    <div className="grid min-h-0 flex-1 grid-cols-3 content-center gap-2.5 sm:gap-3.5">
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
              className={`surface-card flex w-full flex-col items-center justify-center py-3 sm:py-4 ${
                delta ? "border-danger/60" : ""
              }`}
            >
              <div className="font-mono text-xs font-medium tracking-wide text-secondary">
                {node.label}
              </div>
              <div className="mt-1 font-mono text-2xl font-semibold leading-none text-ink tabular-nums sm:text-3xl">
                {live}
              </div>
            </div>
            {!locked && (
              <label className="mt-2 flex w-full flex-col items-center text-xs font-medium text-secondary">
                <span>At step 2</span>
                <input
                  type="number"
                  value={Number.isFinite(guess) ? guess : 0}
                  onChange={(e) => onPredict(node.id, Number(e.target.value))}
                  className="input-field mt-1 min-h-10 w-full max-w-[5.5rem] text-center font-mono text-base font-medium text-ice tabular-nums"
                />
              </label>
            )}
          </div>
        );
      })}
    </div>
  );
}
