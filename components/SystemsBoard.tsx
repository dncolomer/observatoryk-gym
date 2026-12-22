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
              className={`grid aspect-square w-full max-h-24 max-w-24 place-items-center border-2 border-ink ${
                delta ? "bg-rust/15" : "bg-paper-hot"
              }`}
              style={{ boxShadow: "2px 2px 0 #203343" }}
            >
              <div className="text-center">
                <div className="font-mono text-[10px] uppercase tracking-wide text-steel">
                  {node.label}
                </div>
                <div className="font-display text-2xl leading-none text-char">{live}</div>
              </div>
            </div>
            {!locked && (
              <label className="mt-1 block text-center font-mono text-[9px] uppercase tracking-wider text-muted">
                t+2
                <input
                  type="number"
                  value={Number.isFinite(guess) ? guess : 0}
                  onChange={(e) => onPredict(node.id, Number(e.target.value))}
                  className="input-ink mx-auto mt-0.5 block w-12 text-center font-mono text-sm text-rust"
                />
              </label>
            )}
          </div>
        );
      })}
    </div>
  );
}
