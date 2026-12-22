export type SimState = Record<string, number>;

export type SimNode = {
  id: string;
  label: string;
  min?: number;
  max?: number;
};

export type SystemsExercise = {
  id: string;
  title: string;
  setting: string;
  prompt: string;
  example: string;
  nodes: SimNode[];
  predict: string[];
  initial: SimState;
};

export const SYSTEMS: SystemsExercise[] = [
  {
    id: "coffee-line",
    title: "Coffee Shop Queue",
    setting: "Three stations",
    prompt:
      "Coffee shop: one person moves right each minute. Predict each spot in 2 minutes.",
    example: "Now: Line 2, Making 1, Ready 0. Thumb each number for 2 minutes later.",
    nodes: [
      { id: "Line", label: "Line", min: 0, max: 8 },
      { id: "Make", label: "Making", min: 0, max: 2 },
      { id: "Ready", label: "Ready", min: 0, max: 2 },
    ],
    predict: ["Line", "Make", "Ready"],
    initial: { Line: 2, Make: 1, Ready: 0 },
  },
  {
    id: "water-tanks",
    title: "Three Water Tanks",
    setting: "Connected pipes",
    prompt:
      "Three tanks share water. If neighbors differ by 2 or more, 1 unit slides. Predict after 2 ticks.",
    example: "Now: A 7, B 1, C 3. Thumb each tank for two ticks later.",
    nodes: [
      { id: "A", label: "Tank A", min: 0, max: 12 },
      { id: "B", label: "Tank B", min: 0, max: 12 },
      { id: "C", label: "Tank C", min: 0, max: 12 },
    ],
    predict: ["A", "B", "C"],
    initial: { A: 7, B: 1, C: 3 },
  },
  {
    id: "traffic-lights",
    title: "Three Traffic Lights",
    setting: "A short street",
    prompt:
      "Each light steps Red, then Yellow, then Green. Predict all three after 2 minutes.",
    example: "Now: North 2 (green), Mid 0 (red), South 1 (yellow).",
    nodes: [
      { id: "N", label: "North", min: 0, max: 2 },
      { id: "M", label: "Mid", min: 0, max: 2 },
      { id: "S", label: "South", min: 0, max: 2 },
    ],
    predict: ["N", "M", "S"],
    initial: { N: 2, M: 0, S: 1 },
  },
  {
    id: "home-loop",
    title: "Home Power Loop",
    setting: "Sun, battery, AC",
    prompt:
      "Sun charges the battery, then AC drinks 2 if it can. Predict the loop after 2 ticks.",
    example: "Now: Sun on, Battery 2, AC off. Thumb each value two ticks later.",
    nodes: [
      { id: "Sun", label: "Sun", min: 0, max: 1 },
      { id: "Bat", label: "Battery", min: 0, max: 5 },
      { id: "AC", label: "AC", min: 0, max: 1 },
    ],
    predict: ["Sun", "Bat", "AC"],
    initial: { Sun: 1, Bat: 2, AC: 0 },
  },
];

function tickCoffee(s: SimState): SimState {
  let { Line, Make, Ready } = s;
  if (Ready === 1) Ready = 0;
  if (Make === 1 && Ready === 0) {
    Make = 0;
    Ready = 1;
  }
  if (Line > 0 && Make === 0) {
    Line -= 1;
    Make = 1;
  }
  return { Line, Make, Ready };
}

function tickHeat(s: SimState): SimState {
  const { A, B, C } = s;
  let nA = A;
  let nB = B;
  let nC = C;
  if (Math.abs(A - B) >= 2) {
    if (A > B) {
      nA -= 1;
      nB += 1;
    } else {
      nA += 1;
      nB -= 1;
    }
  }
  if (Math.abs(B - C) >= 2) {
    if (B > C) {
      nB -= 1;
      nC += 1;
    } else {
      nB += 1;
      nC -= 1;
    }
  }
  return { A: nA, B: nB, C: nC };
}

function tickLights(s: SimState): SimState {
  return {
    N: (s.N + 1) % 3,
    M: (s.M + 1) % 3,
    S: (s.S + 1) % 3,
  };
}

function tickHome(s: SimState): SimState {
  let { Sun, Bat, AC } = s;
  if (Sun === 1) Bat = Math.min(5, Bat + 1);
  if (Bat >= 2) {
    AC = 1;
    Bat -= 2;
  } else {
    AC = 0;
  }
  Sun = 1 - Sun;
  return { Sun, Bat, AC };
}

export function tickSystems(id: string, state: SimState): SimState {
  switch (id) {
    case "coffee-line":
      return tickCoffee(state);
    case "water-tanks":
      return tickHeat(state);
    case "traffic-lights":
      return tickLights(state);
    case "home-loop":
      return tickHome(state);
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
