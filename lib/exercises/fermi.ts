export type FermiExercise = {
  id: string;
  title: string;
  setting: string;
  prompt: string;
  quantity: string;
  example: string;
  hook: string;
  unit: string;
  log10: number;
  benchmarkLog10: number;
  benchmarkLabel: string;
  band: 1;
};

function f(
  id: string,
  title: string,
  setting: string,
  prompt: string,
  hook: string,
  example: string,
  unit: string,
  log10: number,
): FermiExercise {
  return {
    id,
    title,
    setting,
    prompt,
    quantity: prompt,
    example,
    hook,
    unit,
    log10,
    benchmarkLog10: log10,
    benchmarkLabel: `Around 10^${log10} ${unit}`,
    band: 1,
  };
}

export const FERMIS: FermiExercise[] = [
  f(
    "pianos-berlin",
    "Pianos in Berlin",
    "The city",
    "How many pianos are in Berlin? Snap to the nearest power of 10.",
    "How many pianos are in Berlin?",
    "People, homes, schools. Land near 10^4 or 10^5.",
    "pianos",
    5,
  ),
  f(
    "coffee-madrid",
    "Coffee in Madrid",
    "One day",
    "Cups of coffee sold in Madrid in one day. Snap to a power of 10.",
    "Cups of coffee sold in Madrid per day?",
    "People, cafes, cups each. Land near 10^6.",
    "cups / day",
    6,
  ),
  f(
    "haircuts-london",
    "Haircuts in London",
    "One week",
    "Haircuts given in London in one week. Snap to a power of 10.",
    "Haircuts in London per week?",
    "People, how often they cut. Land near 10^6.",
    "haircuts / week",
    6,
  ),
  f(
    "tennis-bus",
    "Tennis Balls in a Bus",
    "City bus",
    "How many tennis balls fit inside a city bus? Snap to a power of 10.",
    "Tennis balls that fit in a city bus?",
    "Bus volume vs ball volume. Land near 10^5.",
    "balls",
    5,
  ),
  f(
    "pizza-nyc",
    "Pizza in New York",
    "One day",
    "Slices of pizza eaten in New York in one day. Snap to a power of 10.",
    "Pizza slices eaten in NYC per day?",
    "People, slices each. Land near 10^7.",
    "slices / day",
    7,
  ),
  f(
    "trees-central-park",
    "Trees in Central Park",
    "New York",
    "How many trees are in Central Park? Snap to a power of 10.",
    "How many trees in Central Park?",
    "Acres and spacing. Land near 10^4.",
    "trees",
    4,
  ),
  f(
    "bikes-amsterdam",
    "Bicycles in Amsterdam",
    "The city",
    "How many bicycles are in Amsterdam? Snap to a power of 10.",
    "How many bicycles in Amsterdam?",
    "People and bikes per person. Land near 10^6.",
    "bicycles",
    6,
  ),
  f(
    "words-year",
    "Words in a Year",
    "One person",
    "Words spoken by an average person in a year. Snap to a power of 10.",
    "Words an average person speaks in a year?",
    "Words per day times 365. Land near 10^6.",
    "words / year",
    6,
  ),
  f(
    "flights-now",
    "Flights in the Sky",
    "Right now",
    "Commercial flights in the sky right now. Snap to a power of 10.",
    "Commercial flights in the sky right now?",
    "Daily flights and hours aloft. Land near 10^4.",
    "flights",
    4,
  ),
  f(
    "library-books",
    "City Library Books",
    "One public library",
    "Books in a typical city public library. Snap to a power of 10.",
    "Books in a typical city public library?",
    "Shelves and floors. Land near 10^5.",
    "books",
    5,
  ),
  f(
    "showers-tokyo",
    "Showers in Tokyo",
    "One day",
    "Liters of water used for showers in Tokyo per day. Snap to a power of 10.",
    "Shower water used in Tokyo per day?",
    "People, liters per shower. Land near 10^9.",
    "liters / day",
    9,
  ),
  f(
    "office-windows",
    "Office Tower Windows",
    "40 stories",
    "Windows on a 40-story office tower. Snap to a power of 10.",
    "Windows on a 40-story office tower?",
    "Floors times windows per floor. Land near 10^3.",
    "windows",
    3,
  ),
];

export function getFermi(id: string): FermiExercise | undefined {
  return FERMIS.find((e) => e.id === id);
}
