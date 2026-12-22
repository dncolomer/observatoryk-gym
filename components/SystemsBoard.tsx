"use client";

import { RelayWell } from "@/components/BayHub";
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
  const posById: Record<string, string> = {
    N: "left-[2%] top-[4%]",
    E: "right-[2%] top-[4%]",
    W: "left-[2%] bottom-[2%]",
    S: "right-[2%] bottom-[2%]",
    T1: "left-[2%] top-[8%]",
    T2: "left-[35%] top-[4%]",
    T3: "right-[2%] top-[8%]",
  };

  return (
    <div className="relative mx-auto aspect-square w-full max-w-[340px]">
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100">
        <path
          d="M22 22 C 40 8, 60 8, 78 22"
          fill="none"
          stroke="#ffb000"
          strokeWidth="1.4"
          className="pulse-ring"
        />
        <path
          d="M22 78 C 40 92, 60 92, 78 78"
          fill="none"
          stroke="#19d7ff"
          strokeWidth="1.4"
        />
        <path
          d="M18 30 C 8 50, 8 50, 18 70"
          fill="none"
          stroke="#19d7ff"
          strokeWidth="1.2"
        />
        <path
          d="M82 30 C 92 50, 92 50, 82 70"
          fill="none"
          stroke="#ffb000"
          strokeWidth="1.2"
        />
      </svg>
      <RelayWell />
      {ex.nodes.map((node, i) => {
        const live = state[node.id] ?? 0;
        const guess = predict[node.id] ?? 0;
        const delta =
          highlight && highlight[node.id] !== undefined
            ? guess !== highlight[node.id]
            : false;
        const pos = posById[node.id];
        return (
          <div
            key={node.id}
            className={`absolute ${pos ?? ""}`}
            style={
              pos
                ? { width: "30%" }
                : {
                    left: `${6 + (i % 3) * 32}%`,
                    top: `${4 + Math.floor(i / 3) * 46}%`,
                    width: "28%",
                  }
            }
          >
            <div
              className={`grid aspect-square place-items-center rounded-full border-2 ${
                delta
                  ? "border-amber bg-amber/10 shadow-[0_0_18px_#ffb000]"
                  : "border-plasma bg-black/70 shadow-[0_0_16px_#19d7ff]"
              }`}
            >
              <div className="text-center">
                <div className="font-display text-lg leading-none text-plasma">
                  {node.label}
                </div>
                <div className="font-mono text-sm text-white">{live}</div>
              </div>
            </div>
            {!locked && (
              <label className="mt-1 block text-center text-[10px] uppercase tracking-wider text-muted">
                t+2
                <input
                  type="number"
                  value={Number.isFinite(guess) ? guess : 0}
                  onChange={(e) => onPredict(node.id, Number(e.target.value))}
                  className="mx-auto mt-0.5 block w-14 rounded-lg border border-amber/50 bg-black/70 text-center font-mono text-amber outline-none"
                />
              </label>
            )}
          </div>
        );
      })}
    </div>
  );
}
