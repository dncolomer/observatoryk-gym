export type FermiExercise = {
  id: string;
  title: string;
  setting: string;
  quantity: string;
  unit: string;
  example: string;
  benchmarkLog10: number;
  benchmarkLabel: string;
};

export const FERMIS: FermiExercise[] = [
  {
    id: "berlin-pianos",
    title: "Pianos in Berlin",
    setting: "The whole city",
    quantity: "How many pianos are in Berlin?",
    unit: "pianos",
    example: "Homes, schools, halls. Scrub the slider. Ballpark is enough.",
    benchmarkLog10: 4.7,
    benchmarkLabel: "Often around 50K",
  },
  {
    id: "madrid-coffee",
    title: "Coffee in Madrid",
    setting: "One city, one day",
    quantity: "How many cups of coffee are sold in Madrid each day?",
    unit: "cups",
    example: "People × cups each. Scrub the slider while you talk it.",
    benchmarkLog10: 6.0,
    benchmarkLabel: "Often around 1M cups",
  },
  {
    id: "city-haircuts",
    title: "Haircuts This Week",
    setting: "Your city, one week",
    quantity: "How many haircuts happen in your city every week?",
    unit: "haircuts",
    example: "People × share who go × times a year, then per week.",
    benchmarkLog10: 4.8,
    benchmarkLabel: "A mid city is often around 60K",
  },
  {
    id: "tennis-bus",
    title: "Tennis Balls in a Bus",
    setting: "A school bus",
    quantity: "How many tennis balls would fill a bus?",
    unit: "balls",
    example: "Bus as a box, ball as a small cube, divide.",
    benchmarkLog10: 5.0,
    benchmarkLabel: "Around 100K balls",
  },
];

export function getFermi(id: string): FermiExercise | undefined {
  return FERMIS.find((e) => e.id === id);
}
