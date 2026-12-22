export type FermiExercise = {
  id: string;
  title: string;
  setting: string;
  quantity: string;
  unit: string;
  notes: string;
  example: string;
  benchmarkLog10: number;
  benchmarkLabel: string;
  chain: string[];
};

export const FERMIS: FermiExercise[] = [
  {
    id: "city-coffee",
    title: "Coffee in Your City",
    setting: "Today, where you live",
    quantity: "How many cups of coffee are sold in your city today?",
    unit: "cups",
    notes: "Pick a city size you know. Rough is the point.",
    example:
      "A rep looks like: people in the city, share who buy coffee, cups per buyer. Then a low, a best, and a high.",
    benchmarkLog10: 6,
    benchmarkLabel: "A big city is often around 10^6 cups",
    chain: [
      "People in the city (say 1 million, or scale yours).",
      "Maybe 1 in 3 adults buys a cup, about once today.",
      "1e6 * 1/3 ~ 3e5 to a few million. Order of 10^5 to 10^6.",
    ],
  },
  {
    id: "music-year",
    title: "Hours of Music a Year",
    setting: "Your ears, one year",
    quantity: "How many hours of music do you hear in a year?",
    unit: "hours",
    notes: "Include background music, not only playlists you chose.",
    example:
      "A rep looks like: hours per day you hear music, times 365. Then a low, a best, and a high.",
    benchmarkLog10: 3,
    benchmarkLabel: "Many people land near 10^3 hours",
    chain: [
      "Hours of music in a typical day (1 to 4 is common).",
      "Times about 365 days.",
      "2 hours * 365 ~ 700 hours, so around 10^3.",
    ],
  },
  {
    id: "tennis-bus",
    title: "Tennis Balls in a Bus",
    setting: "A school bus",
    quantity: "How many tennis balls would fill a bus?",
    unit: "balls",
    notes: "Packing gaps are fine. Get the order of magnitude.",
    example:
      "A rep looks like: bus as a box, ball as a small cube, divide. Then a low, a best, and a high.",
    benchmarkLog10: 5,
    benchmarkLabel: "Around 10^5 balls",
    chain: [
      "Bus about 10 m * 2.5 m * 2.5 m ~ 60 m^3.",
      "A tennis ball is about 7 cm, so ~ 3e-4 m^3 each.",
      "60 / 3e-4 ~ 2e5. Packing waste drops it near 10^5.",
    ],
  },
  {
    id: "lifetime-steps",
    title: "Steps in a Lifetime",
    setting: "Walking, one person",
    quantity: "How many steps do you walk in a lifetime?",
    unit: "steps",
    notes: "Use a life you can imagine, not a record athlete.",
    example:
      "A rep looks like: steps per day, times days in a life. Then a low, a best, and a high.",
    benchmarkLog10: 8,
    benchmarkLabel: "Around 10^8 steps",
    chain: [
      "Steps per day, say 4,000 to 10,000.",
      "Days in 80 years ~ 3e4.",
      "7e3 * 3e4 ~ 2e8, so around 10^8.",
    ],
  },
];

export function getFermi(id: string): FermiExercise | undefined {
  return FERMIS.find((e) => e.id === id);
}
