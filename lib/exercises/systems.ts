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
  example: string;
};

export const SYSTEMS: SystemsExercise[] = [
  {
    id: "coffee-line",
    title: "Coffee Shop Line",
    setting: "Three stations",
    brief: "People move from line, to making, to ready.",
    rules: [
      "If Ready is 1, the cup is taken: Ready becomes 0.",
      "Then Making moves to Ready if Ready is empty.",
      "Then if Line is above 0 and Making is empty, one person steps in.",
    ],
    nodes: [
      { id: "Line", label: "Line" },
      { id: "Make", label: "Making" },
      { id: "Ready", label: "Ready" },
    ],
    predict: ["Line", "Make", "Ready"],
    initial: { Line: 2, Make: 1, Ready: 0 },
    example:
      "Start: Line 2, Making 1, Ready 0. After two steps, who is still in line and is a cup sitting at Ready?",
  },
  {
    id: "water-tanks",
    title: "Three Water Tanks",
    setting: "Connected pipes",
    brief: "Water slides from a fuller tank to a neighbor.",
    rules: [
      "Pairs are A-B and B-C only.",
      "If they differ by 2 or more, 1 unit moves from the fuller to the emptier.",
      "Both pairs use the same snapshot, so B can get water from both sides.",
    ],
    nodes: [
      { id: "A", label: "Tank A" },
      { id: "B", label: "Tank B" },
      { id: "C", label: "Tank C" },
    ],
    predict: ["A", "B", "C"],
    initial: { A: 7, B: 1, C: 3 },
    example:
      "Start: A 7, B 1, C 3. After two steps, which tank holds the most water?",
  },
  {
    id: "traffic-lights",
    title: "Three Traffic Lights",
    setting: "A short street",
    brief: "Each light steps Red to Yellow to Green, then back to Red.",
    rules: [
      "0 is Red, 1 is Yellow, 2 is Green.",
      "Each tick a light becomes (value + 1), wrapping at 3.",
      "The three lights start on different colors.",
    ],
    nodes: [
      { id: "N", label: "North" },
      { id: "M", label: "Mid" },
      { id: "S", label: "South" },
    ],
    predict: ["N", "M", "S"],
    initial: { N: 2, M: 0, S: 1 },
    example:
      "Start: North Green (2), Mid Red (0), South Yellow (1). After two steps, which light is green?",
  },
  {
    id: "home-loop",
    title: "Home Power Loop",
    setting: "Sun, battery, AC",
    brief: "Sun fills the battery. AC drinks from it.",
    rules: [
      "If Sun is 1, Battery goes up by 1, max 5.",
      "Then if Battery is 2 or more, AC turns on and Battery drops by 2. Else AC is 0.",
      "Then Sun flips from 1 to 0 or 0 to 1.",
    ],
    nodes: [
      { id: "Sun", label: "Sun" },
      { id: "Bat", label: "Battery" },
      { id: "AC", label: "AC" },
    ],
    predict: ["Sun", "Bat", "AC"],
    initial: { Sun: 1, Bat: 2, AC: 0 },
    example:
      "Start: Sun on, Battery 2, AC off. After two steps, is the AC on, and what is the battery?",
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
