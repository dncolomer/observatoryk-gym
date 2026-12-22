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
    <div className="grid min-h-0 flex-1 grid-cols-3 content-center gap-2">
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
              className={`grid aspect-square w-full max-h-24 max-w-24 place-items-center rounded-full border-2 ${
                delta
                  ? "border-amber bg-amber/10 shadow-[0_0_14px_#ffb000]"
                  : "border-plasma bg-black/70 shadow-[0_0_12px_#19d7ff]"
              }`}
            >
              <div className="text-center">
                <div className="font-display text-sm leading-none text-plasma">
                  {node.label}
                </div>
                <div className="font-mono text-lg text-white">{live}</div>
              </div>
            </div>
            {!locked && (
              <label className="mt-1 block text-center text-[9px] uppercase tracking-wider text-muted">
                t+2
                <input
                  type="number"
                  value={Number.isFinite(guess) ? guess : 0}
                  onChange={(e) => onPredict(node.id, Number(e.target.value))}
                  className="mx-auto mt-0.5 block w-12 rounded-lg border border-amber/50 bg-black/70 text-center font-mono text-sm text-amber outline-none"
                />
              </label>
            )}
          </div>
        );
      })}
    </div>
  );
}
