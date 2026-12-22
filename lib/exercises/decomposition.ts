export type DecompBucket = "first" | "next" | "skip";

export type DecompPiece = {
  id: string;
  label: string;
  suggested: DecompBucket;
};

export type DecompExercise = {
  id: string;
  title: string;
  setting: string;
  prompt: string;
  example: string;
  pieces: DecompPiece[];
};

export const DECOMPOSITIONS: DecompExercise[] = [
  {
    id: "dinner-30",
    title: "30-Person Dinner",
    setting: "Tonight, your place",
    prompt:
      "You're hosting 30 people tonight. Sort each piece into first, next, or skip.",
    example: "Swipe or tap First, Next, or Skip. Example: stew first, flowers skip.",
    pieces: [
      { id: "menu", label: "One-pot stew for 30", suggested: "first" },
      { id: "shop", label: "Shop list and pickup", suggested: "first" },
      { id: "seats", label: "Borrow extra chairs", suggested: "next" },
      { id: "plates", label: "Plates, cups, serving spoons", suggested: "next" },
      { id: "flowers", label: "Fresh flower centerpieces", suggested: "skip" },
      { id: "dessert", label: "Homemade three-layer cake", suggested: "skip" },
    ],
  },
  {
    id: "move-weekend",
    title: "Move in a Weekend",
    setting: "Old place to new place",
    prompt:
      "You're moving apartments this weekend. Sort each piece into first, next, or skip.",
    example: "Keys and van first. Fancy wall art can skip.",
    pieces: [
      { id: "boxes", label: "Pack kitchen and clothes", suggested: "first" },
      { id: "van", label: "Book a van and helpers", suggested: "first" },
      { id: "keys", label: "New keys and elevator time", suggested: "first" },
      { id: "clean", label: "Quick clean of the old place", suggested: "next" },
      { id: "art", label: "Hang every picture this weekend", suggested: "skip" },
      { id: "paint", label: "Repaint the new living room", suggested: "skip" },
    ],
  },
  {
    id: "morning-routine",
    title: "Slow Morning Fix",
    setting: "Weekday, 7am crunch",
    prompt:
      "Your weekday morning always runs late. Sort each piece into first, next, or skip.",
    example: "Clothes and bag first. Extra phone scroll can skip.",
    pieces: [
      { id: "clothes", label: "Lay out clothes the night before", suggested: "first" },
      { id: "bag", label: "Pack bag and keys by the door", suggested: "first" },
      { id: "breakfast", label: "Same 5-minute breakfast", suggested: "next" },
      { id: "kids", label: "Kids lunches in the fridge", suggested: "next" },
      { id: "scroll", label: "Twenty minutes of phone in bed", suggested: "skip" },
      { id: "ironing", label: "Iron a fresh shirt every morning", suggested: "skip" },
    ],
  },
  {
    id: "weekend-workshop",
    title: "Weekend Workshop",
    setting: "Saturday plus Sunday",
    prompt:
      "You're launching a weekend workshop. Sort each piece into first, next, or skip.",
    example: "Room and sign-up first. Fancy printed binders can skip.",
    pieces: [
      { id: "room", label: "Book a room and chairs", suggested: "first" },
      { id: "signup", label: "Simple sign-up link", suggested: "first" },
      { id: "plan", label: "Two-hour session outline", suggested: "next" },
      { id: "snacks", label: "Water and cheap snacks", suggested: "next" },
      { id: "binders", label: "Custom printed binders", suggested: "skip" },
      { id: "video", label: "Pro video crew for day one", suggested: "skip" },
    ],
  },
];

export function getDecomp(id: string): DecompExercise | undefined {
  return DECOMPOSITIONS.find((e) => e.id === id);
}
