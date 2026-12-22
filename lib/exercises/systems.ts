export type SimState = Record<string, number>;

export type SimNode = {
  id: string;
  label: string;
  unit?: string;
};

export type SystemsExercise = {
  id: string;
  title: string;
  setting: string;
  brief: string;
  rules: string[];
  nodes: SimNode[];
  predict: string[];
  initial: SimState;
};

export const SYSTEMS: SystemsExercise[] = [
  {
    id: "k17-ring",
    title: "K-17 Mirror Ring",
    setting: "Bay K-17 · sector handshake bus",
    brief:
      "Four relays sit on a one-way ring. Each slot holds a single token or nothing. Tokens try to step clockwise every tick. If the next slot is occupied, the token stays put. All relays read the same snapshot, then write together.",
    rules: [
      "Order is North to East to South to West to North.",
      "A token moves only if the next relay is empty at t.",
      "Updates are simultaneous. No chain reactions inside one tick.",
    ],
    nodes: [
      { id: "N", label: "K-14" },
      { id: "E", label: "K-15" },
      { id: "S", label: "K-17" },
      { id: "W", label: "K-16" },
    ],
    predict: ["N", "E", "S", "W"],
    initial: { N: 1, E: 0, S: 1, W: 0 },
  },
  {
    id: "coolant-queue",
    title: "Extropic Dump Queue",
    setting: "Heat well · chip coolant return",
    brief:
      "A short queue buffers heat packets before the dump pump. The pump always tries to pull one packet first. Then two packets arrive from the sphere face. Capacity is 4. Anything above that clamps and raises the alarm for that tick only.",
    rules: [
      "If Q > 0, pump draws 1, P=1, dumped increases by 1. Else P=0.",
      "Then Q increases by 2.",
      "If Q > 4, set Q=4 and alarm=1. Else alarm=0.",
    ],
    nodes: [
      { id: "Q", label: "Queue", unit: "pk" },
      { id: "P", label: "Pump" },
      { id: "A", label: "Alarm" },
      { id: "D", label: "Dumped" },
    ],
    predict: ["Q", "P", "A", "D"],
    initial: { Q: 3, P: 0, A: 0, D: 0 },
  },
  {
    id: "bay-line",
    title: "Conditioning Line",
    setting: "Bay floor · three-station fixture",
    brief:
      "Workpieces move down a three-station line. Stations hold at most one piece. Completions happen at C first, then pieces shift downstream, then waiting stock feeds A. No station receives two pieces in one tick.",
    rules: [
      "If C holds a piece, it finishes: C=0 and done increases by 1.",
      "Then B moves to C if C is empty. Then A moves to B if B is empty.",
      "Then if wait > 0 and A is empty, wait drops by 1 and A loads.",
    ],
    nodes: [
      { id: "W", label: "Wait" },
      { id: "A", label: "Station A" },
      { id: "B", label: "Station B" },
      { id: "C", label: "Station C" },
      { id: "Done", label: "Done" },
    ],
    predict: ["W", "A", "B", "C", "Done"],
    initial: { W: 2, A: 1, B: 1, C: 0, Done: 0 },
  },
  {
    id: "heat-bleed",
    title: "Three-Tank Bleed",
    setting: "Radiator loop · discrete heat units",
    brief:
      "Three tanks sit in a line. Each tick, each adjacent pair compares a snapshot. If they differ by 2 or more, one heat unit moves from the hotter tank to the cooler one. Both pairs resolve from the same snapshot, so T2 can receive from both sides in one tick.",
    rules: [
      "Pairs are T1-T2 and T2-T3 only.",
      "Flow of 1 occurs when |diff| >= 2, using values at t.",
      "No flow along a pair when the snapshot diff is 0 or 1.",
    ],
    nodes: [
      { id: "T1", label: "Tank 1" },
      { id: "T2", label: "Tank 2" },
      { id: "T3", label: "Tank 3" },
    ],
    predict: ["T1", "T2", "T3"],
    initial: { T1: 7, T2: 1, T3: 3 },
  },
  {
    id: "shift-clock",
    title: "Latch Chain",
    setting: "Override register · three D latches",
    brief:
      "A one-bit input D feeds three latches in series. On each tick the latches sample left to right from the snapshot: Q0 takes D, Q1 takes Q0, Q2 takes Q1. After the sample, D flips (1 becomes 0, 0 becomes 1).",
    rules: [
      "All latches read t, then write t+1 together.",
      "Q0(t+1) = D(t), Q1(t+1) = Q0(t), Q2(t+1) = Q1(t).",
      "Then D(t+1) = 1 - D(t).",
    ],
    nodes: [
      { id: "D", label: "D in" },
      { id: "Q0", label: "Q0" },
      { id: "Q1", label: "Q1" },
      { id: "Q2", label: "Q2" },
    ],
    predict: ["D", "Q0", "Q1", "Q2"],
    initial: { D: 1, Q0: 0, Q1: 1, Q2: 0 },
  },
];

function tickK17(s: SimState): SimState {
  const nextOf: Record<string, string> = {
    N: "E",
    E: "S",
    S: "W",
    W: "N",
  };
  const n: SimState = { N: 0, E: 0, S: 0, W: 0 };
  for (const id of ["N", "E", "S", "W"]) {
    if (s[id] === 1) {
      const nxt = nextOf[id];
      if (s[nxt] === 0) n[nxt] = 1;
      else n[id] = 1;
    }
  }
  return n;
}

function tickCoolant(s: SimState): SimState {
  let Q = s.Q;
  let P = 0;
  let D = s.D;
  if (Q > 0) {
    Q -= 1;
    P = 1;
    D += 1;
  }
  Q += 2;
  let A = 0;
  if (Q > 4) {
    Q = 4;
    A = 1;
  }
  return { Q, P, A, D };
}

function tickLine(s: SimState): SimState {
  let { W, A, B, C, Done } = s;
  if (C === 1) {
    C = 0;
    Done += 1;
  }
  if (B === 1 && C === 0) {
    B = 0;
    C = 1;
  }
  if (A === 1 && B === 0) {
    A = 0;
    B = 1;
  }
  if (W > 0 && A === 0) {
    W -= 1;
    A = 1;
  }
  return { W, A, B, C, Done };
}

function tickHeat(s: SimState): SimState {
  let { T1, T2, T3 } = s;
  let n1 = T1;
  let n2 = T2;
  let n3 = T3;
  if (Math.abs(T1 - T2) >= 2) {
    if (T1 > T2) {
      n1 -= 1;
      n2 += 1;
    } else {
      n1 += 1;
      n2 -= 1;
    }
  }
  if (Math.abs(T2 - T3) >= 2) {
    if (T2 > T3) {
      n2 -= 1;
      n3 += 1;
    } else {
      n2 += 1;
      n3 -= 1;
    }
  }
  return { T1: n1, T2: n2, T3: n3 };
}

function tickShift(s: SimState): SimState {
  return {
    Q0: s.D,
    Q1: s.Q0,
    Q2: s.Q1,
    D: 1 - s.D,
  };
}

export function tickSystems(id: string, state: SimState): SimState {
  switch (id) {
    case "k17-ring":
      return tickK17(state);
    case "coolant-queue":
      return tickCoolant(state);
    case "bay-line":
      return tickLine(state);
    case "heat-bleed":
      return tickHeat(state);
    case "shift-clock":
      return tickShift(state);
    default:
      return state;
  }
}

export function simulateToT2(ex: SystemsExercise): SimState[] {
  const t0 = { ...ex.initial };
  const t1 = tickSystems(ex.id, t0);
  const t2 = tickSystems(ex.id, t1);
  return [t0, t1, t2];
}

export function getSystems(id: string): SystemsExercise | undefined {
  return SYSTEMS.find((e) => e.id === id);
}
