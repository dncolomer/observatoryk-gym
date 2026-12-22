export type SimState = Record<string, number>;

export type SimNode = {
  id: string;
  label: string;
  min?: number;
  max?: number;
};

export type SystemsKind = "pipeline" | "balance" | "cycle" | "charge";

export type SystemsExercise = {
  id: string;
  title: string;
  setting: string;
  prompt: string;
  example: string;
  hook: string;
  kind: SystemsKind;
  nodes: SimNode[];
  predict: string[];
  initial: SimState;
};

const PIPE = (
  a: string,
  b: string,
  c: string,
): SimNode[] => [
  { id: "Line", label: a, min: 0, max: 8 },
  { id: "Make", label: b, min: 0, max: 2 },
  { id: "Ready", label: c, min: 0, max: 2 },
];

function pipe(
  id: string,
  title: string,
  setting: string,
  prompt: string,
  hook: string,
  labels: [string, string, string],
  initial: [number, number, number],
): SystemsExercise {
  const nodes = PIPE(...labels);
  return {
    id,
    title,
    setting,
    prompt,
    example: `Now: ${labels[0]} ${initial[0]}, ${labels[1]} ${initial[1]}, ${labels[2]} ${initial[2]}. Predict two steps.`,
    hook,
    kind: "pipeline",
    nodes,
    predict: ["Line", "Make", "Ready"],
    initial: { Line: initial[0], Make: initial[1], Ready: initial[2] },
  };
}

export const SYSTEMS: SystemsExercise[] = [
  pipe(
    "coffee-line",
    "Coffee Shop Queue",
    "Three stations",
    "Coffee shop: one person moves right each minute. Predict each spot in 2 minutes.",
    "Predict the coffee queue after two minutes.",
    ["Line", "Making", "Ready"],
    [2, 1, 0],
  ),
  pipe(
    "airport-security",
    "Airport Security",
    "ID, scan, bags",
    "Security lane: one traveler moves right each minute. Predict Wait, Scan, and Bags in 2 minutes.",
    "Predict the airport security lane after two minutes.",
    ["Wait", "Scan", "Bags"],
    [3, 1, 0],
  ),
  pipe(
    "er-triage",
    "ER Triage Rooms",
    "A busy night",
    "ER: one patient moves right each minute. Predict Waiting, Triage, and Room in 2 minutes.",
    "Predict ER triage after two minutes.",
    ["Waiting", "Triage", "Room"],
    [4, 1, 1],
  ),
  pipe(
    "toll-merge",
    "Highway Toll Merge",
    "One booth open",
    "Toll lane: one car moves right each minute. Predict Queue, Booth, and Gone in 2 minutes.",
    "Predict the toll merge after two minutes.",
    ["Queue", "Booth", "Gone"],
    [3, 1, 0],
  ),
  pipe(
    "bakery-oven",
    "Bakery Oven Pipeline",
    "Morning bake",
    "Bakery: one tray moves right each minute. Predict Dough, Oven, and Cool in 2 minutes.",
    "Predict the bakery line after two minutes.",
    ["Dough", "Oven", "Cool"],
    [2, 1, 0],
  ),
  pipe(
    "library-returns",
    "Library Book Returns",
    "Desk and cart",
    "Returns: one stack moves right each minute. Predict Bin, Scan, and Shelf in 2 minutes.",
    "Predict library returns after two minutes.",
    ["Bin", "Scan", "Shelf"],
    [3, 1, 0],
  ),
  pipe(
    "kitchen-pass",
    "Restaurant Kitchen Pass",
    "Dinner rush",
    "Kitchen: one plate moves right each minute. Predict Prep, Pass, and Table in 2 minutes.",
    "Predict the kitchen pass after two minutes.",
    ["Prep", "Pass", "Table"],
    [2, 1, 1],
  ),
  pipe(
    "bikeshare-rack",
    "Bike-Share Rack",
    "End of commute",
    "Rack flow: one bike moves right each minute. Predict Street, Dock, and Gone in 2 minutes.",
    "Predict the bike-share rack after two minutes.",
    ["Street", "Dock", "Gone"],
    [3, 1, 0],
  ),
  pipe(
    "parcel-hub",
    "Parcel Sorting Hub",
    "Night shift",
    "Hub: one parcel moves right each minute. Predict In, Sort, and Out in 2 minutes.",
    "Predict the parcel hub after two minutes.",
    ["In", "Sort", "Out"],
    [4, 1, 0],
  ),
  pipe(
    "car-wash",
    "Car Wash Bays",
    "Saturday morning",
    "Wash: one car moves right each minute. Predict Line, Wash, and Dry in 2 minutes.",
    "Predict the car wash after two minutes.",
    ["Line", "Wash", "Dry"],
    [2, 1, 0],
  ),
  pipe(
    "concessions",
    "Movie Concessions",
    "Previews starting",
    "Counter: one order moves right each minute. Predict Queue, Pour, and Pickup in 2 minutes.",
    "Predict concessions after two minutes.",
    ["Queue", "Pour", "Pickup"],
    [3, 1, 1],
  ),
  pipe(
    "ferry-ramp",
    "Ferry Boarding Ramp",
    "Last call",
    "Ramp: one car moves right each minute. Predict Lot, Ramp, and Deck in 2 minutes.",
    "Predict ferry boarding after two minutes.",
    ["Lot", "Ramp", "Deck"],
    [3, 1, 0],
  ),
  pipe(
    "print-shop",
    "Print Shop Stages",
    "Rush job",
    "Print shop: one job moves right each minute. Predict File, Press, and Bind in 2 minutes.",
    "Predict the print shop after two minutes.",
    ["File", "Press", "Bind"],
    [2, 1, 0],
  ),
];

function tickPipeline(s: SimState): SimState {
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

export function tickSystems(_id: string, state: SimState, kind: SystemsKind = "pipeline"): SimState {
  if (kind === "pipeline") return tickPipeline(state);
  return state;
}

export function simulateToT2(ex: SystemsExercise): SimState[] {
  const t0 = { ...ex.initial };
  const t1 = tickSystems(ex.id, t0, ex.kind);
  const t2 = tickSystems(ex.id, t1, ex.kind);
  return [t0, t1, t2];
}

export function getSystems(id: string): SystemsExercise | undefined {
  return SYSTEMS.find((e) => e.id === id);
}
