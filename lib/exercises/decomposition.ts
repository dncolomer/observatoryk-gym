export type DecompRef = {
  parts: string[];
  constraints: string[];
  failures: string[];
};

export type DecompExercise = {
  id: string;
  title: string;
  setting: string;
  prompt: string;
  hint: string;
  example: string;
  reference: DecompRef;
};

export const DECOMPOSITIONS: DecompExercise[] = [
  {
    id: "dinner-10",
    title: "Dinner for 10",
    setting: "2 hours, your kitchen",
    prompt: "Dinner for 10. Two hours. Break it down.",
    hint: "Food, space, time, and people.",
    example: "Parts, limits, risks. Example: oven, 2 hours, a late guest.",
    reference: {
      parts: ["Menu and shop list", "Cook path and oven slots", "Table, seats, plates", "Guests and timing"],
      constraints: ["Only 2 hours", "One oven", "Seats for 10", "One cook, maybe a helper"],
      failures: ["Dish not done together", "Not enough seats", "Someone cannot eat the food", "Kitchen bottleneck"],
    },
  },
  {
    id: "move-weekend",
    title: "Move in a Weekend",
    setting: "Old place to new place",
    prompt: "Move apartments in one weekend. Break it down.",
    hint: "Boxes, van, keys, and sleep.",
    example: "Parts, limits, risks. Example: boxes, Sunday night, rain.",
    reference: {
      parts: ["Pack rooms", "Van or friends cars", "Keys and building access", "Clean old place"],
      constraints: ["Saturday plus Sunday only", "Elevator or stairs", "Sleep somewhere Sunday night"],
      failures: ["Too many boxes for the van", "Keys not ready", "Building closed hours", "No food or water mid-day"],
    },
  },
  {
    id: "carry-on-trip",
    title: "3-Day Carry-On Trip",
    setting: "One bag, three days",
    prompt: "3-day trip. One carry-on. Break it down.",
    hint: "Clothes, chargers, and what you cannot buy there.",
    example: "Parts, limits, risks. Example: clothes, bag size, lost charger.",
    reference: {
      parts: ["Clothes for 3 days", "Toiletries that pass security", "IDs, tickets, money", "Phone charger"],
      constraints: ["One bag", "Liquid rules", "Weather at the destination"],
      failures: ["Bag overweight", "Forgot charger", "Wrong weather clothes", "Meds left at home"],
    },
  },
  {
    id: "weekend-stand",
    title: "Weekend Neighborhood Stand",
    setting: "Saturday plus Sunday",
    prompt: "Neighborhood weekend stand. Break it down.",
    hint: "Stuff to sell, cash, weather, and help.",
    example: "Parts, limits, risks. Example: table, Sunday 4pm, rain.",
    reference: {
      parts: ["Table and sign", "Things to sell", "Cash and change", "One helper"],
      constraints: ["Two days only", "Sidewalk space", "Weather", "You cannot leave the table"],
      failures: ["Rain with no cover", "No change for a twenty", "Sold out too early", "Nobody knows you are there"],
    },
  },
];

export function getDecomp(id: string): DecompExercise | undefined {
  return DECOMPOSITIONS.find((e) => e.id === id);
}
