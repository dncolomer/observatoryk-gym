export type DecompBucket = "first" | "next" | "skip";

export type DecompPiece = {
  id: string;
  label: string;
  gold: DecompBucket;
};

export type DecompExercise = {
  id: string;
  title: string;
  setting: string;
  prompt: string;
  example: string;
  hook: string;
  pieces: DecompPiece[];
};

function d(
  id: string,
  title: string,
  setting: string,
  prompt: string,
  hook: string,
  example: string,
  pieces: [string, DecompBucket][],
): DecompExercise {
  return {
    id,
    title,
    setting,
    prompt,
    example,
    hook,
    pieces: pieces.map(([label, gold], i) => ({
      id: `${id}-${i + 1}`,
      label,
      gold,
    })),
  };
}

export const DECOMPOSITIONS: DecompExercise[] = [
  d(
    "dinner-30",
    "Dinner for 30",
    "Saturday night",
    "Sort each task: First, Next, or Skip.",
    "Sort dinner tasks into First, Next, Skip.",
    "First: oven, guest count. Next: playlist. Skip: matching napkins.",
    [
      ["Count plates and chairs", "first"],
      ["Preheat the oven", "first"],
      ["Pick a 3-song playlist", "next"],
      ["Buy matching linen napkins", "skip"],
      ["Chop vegetables", "first"],
      ["Print fancy menus", "skip"],
    ],
  ),
  d(
    "move-weekend",
    "Move in One Weekend",
    "Keys Friday",
    "Sort each task: First, Next, or Skip.",
    "Sort a weekend move into First, Next, Skip.",
    "First: boxes, truck. Next: plants. Skip: paint every wall.",
    [
      ["Reserve a truck", "first"],
      ["Box kitchen glass", "first"],
      ["Repaint the old bedroom", "skip"],
      ["Forward mail", "next"],
      ["Label boxes by room", "first"],
      ["Buy new sofa today", "skip"],
    ],
  ),
  d(
    "morning-routine",
    "Chaotic Morning",
    "Alarm rang late",
    "Sort each task: First, Next, or Skip.",
    "Tame a chaotic morning: First, Next, Skip.",
    "First: keys, bag. Next: coffee. Skip: inbox zero.",
    [
      ["Find keys and bag", "first"],
      ["Brush teeth", "first"],
      ["Clear the whole inbox", "skip"],
      ["Pour coffee in a cup", "next"],
      ["Put shoes on", "first"],
      ["Reorganize the closet", "skip"],
    ],
  ),
  d(
    "street-fair",
    "Neighborhood Street Fair",
    "Sunday block party",
    "Sort each task: First, Next, or Skip.",
    "Sort street-fair tasks into First, Next, Skip.",
    "First: permit, tables. Next: flyers. Skip: fireworks.",
    [
      ["Get the street permit", "first"],
      ["Borrow folding tables", "first"],
      ["Hire a fireworks crew", "skip"],
      ["Print 40 flyers", "next"],
      ["Ask two neighbors to help", "first"],
      ["Build a stage from scratch", "skip"],
    ],
  ),
  d(
    "carry-on-trip",
    "10-Day Carry-On Trip",
    "One bag only",
    "Sort each task: First, Next, or Skip.",
    "Pack a 10-day trip: First, Next, Skip.",
    "First: passport, meds. Next: chargers. Skip: hair dryer.",
    [
      ["Passport and tickets", "first"],
      ["Meds for 10 days", "first"],
      ["Pack a hair dryer", "skip"],
      ["Phone charger and cable", "next"],
      ["7 shirts that mix", "first"],
      ["Bring three pairs of boots", "skip"],
    ],
  ),
  d(
    "garage-declutter",
    "Declutter the Garage",
    "Saturday only",
    "Sort each task: First, Next, or Skip.",
    "Sort garage clutter into First, Next, Skip.",
    "First: trash, donate pile. Next: shelves. Skip: full remodel.",
    [
      ["Pull trash to the curb", "first"],
      ["Make a donate pile", "first"],
      ["Rebuild the roof", "skip"],
      ["Put tools on one shelf", "next"],
      ["Sweep the floor", "first"],
      ["Install a car lift", "skip"],
    ],
  ),
  d(
    "book-club",
    "Launch a Book Club",
    "First meeting Friday",
    "Sort each task: First, Next, or Skip.",
    "Launch a local book club: First, Next, Skip.",
    "First: date, book. Next: snacks. Skip: custom logo.",
    [
      ["Pick a first book", "first"],
      ["Set a date and place", "first"],
      ["Commission a logo", "skip"],
      ["Text 6 friends", "first"],
      ["Buy simple snacks", "next"],
      ["Print leather journals", "skip"],
    ],
  ),
  d(
    "surprise-birthday",
    "Surprise Birthday",
    "They get home at 7",
    "Sort each task: First, Next, or Skip.",
    "Plan a surprise party: First, Next, Skip.",
    "First: guest list, cake. Next: balloons. Skip: ice sculpture.",
    [
      ["Confirm who can come", "first"],
      ["Order a cake", "first"],
      ["Rent an ice sculpture", "skip"],
      ["Hide the gifts", "first"],
      ["Blow up 10 balloons", "next"],
      ["Hire a live band", "skip"],
    ],
  ),
  d(
    "flight-cancel",
    "Flight Cancelled",
    "Airport, 9pm",
    "Sort each task: First, Next, or Skip.",
    "Recover from a cancelled flight: First, Next, Skip.",
    "First: rebook, hotel. Next: texts. Skip: upgrade hunt.",
    [
      ["Rebook the next flight", "first"],
      ["Book a nearby hotel", "first"],
      ["Argue for first class", "skip"],
      ["Text family the new plan", "next"],
      ["Grab water and a snack", "first"],
      ["Shop duty-free gifts", "skip"],
    ],
  ),
  d(
    "teach-bike",
    "Teach a Kid to Bike",
    "Park this afternoon",
    "Sort each task: First, Next, or Skip.",
    "Teach bike riding: First, Next, Skip.",
    "First: helmet, seat height. Next: grass start. Skip: tricks.",
    [
      ["Put on a helmet", "first"],
      ["Lower the seat", "first"],
      ["Practice wheelies", "skip"],
      ["Start on grass", "first"],
      ["Walk beside for 10 meters", "next"],
      ["Buy a racing bike today", "skip"],
    ],
  ),
  d(
    "home-office",
    "Home Office on a Budget",
    "One weekend",
    "Sort each task: First, Next, or Skip.",
    "Set up a cheap home office: First, Next, Skip.",
    "First: desk, lamp. Next: cable tidy. Skip: marble desk.",
    [
      ["Clear a table surface", "first"],
      ["Add a lamp", "first"],
      ["Buy a marble desk", "skip"],
      ["Tape cables together", "next"],
      ["Pick one chair that fits", "first"],
      ["Paint the whole room gold", "skip"],
    ],
  ),
  d(
    "garage-sale",
    "Run a Garage Sale",
    "Sunday 8am",
    "Sort each task: First, Next, or Skip.",
    "Run a garage sale: First, Next, Skip.",
    "First: price tags, tables. Next: signs. Skip: card reader.",
    [
      ["Price 20 items", "first"],
      ["Set two tables outside", "first"],
      ["Buy a card machine", "skip"],
      ["Tape a sign at the corner", "next"],
      ["Make a cash box", "first"],
      ["Hire a photographer", "skip"],
    ],
  ),
  d(
    "family-meals",
    "Week of Family Meals",
    "Sunday evening",
    "Sort each task: First, Next, or Skip.",
    "Prep a week of meals: First, Next, Skip.",
    "First: list, shop. Next: chop. Skip: 7 gourmet nights.",
    [
      ["Write 5 simple dinners", "first"],
      ["Shop once", "first"],
      ["Cook 7 gourmet courses", "skip"],
      ["Chop onions and carrots", "next"],
      ["Cook a pot of rice", "first"],
      ["Plate with tweezers", "skip"],
    ],
  ),
];

export function getDecomp(id: string): DecompExercise | undefined {
  return DECOMPOSITIONS.find((e) => e.id === id);
}
