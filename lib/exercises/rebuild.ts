export type RebuildExercise = {
  id: string;
  title: string;
  setting: string;
  prompt: string;
  example: string;
  reference: string[];
};

export const REBUILDS: RebuildExercise[] = [
  {
    id: "thermostat",
    title: "Room Thermostat",
    setting: "Your house",
    prompt: "How does a thermostat keep a room warm? Explain it from scratch.",
    example:
      "A rep sounds like: It reads the room. If it is colder than the set number, it turns the heat on. When it catches up, it turns the heat off.",
    reference: [
      "A sensor reads the room temperature against the number you set.",
      "If the room is too cold, it tells the heater or furnace to run.",
      "When the room reaches the set point, it shuts the heat off so it does not overshoot forever.",
    ],
  },
  {
    id: "ice-floats",
    title: "Why Ice Floats",
    setting: "A glass of water",
    prompt: "Why does ice float on water? Explain it from scratch.",
    example:
      "A rep sounds like: Ice takes up more space than the same amount of liquid water, so it is lighter for its size and sits on top.",
    reference: [
      "Same amount of H2O can pack tighter as a liquid than as ice.",
      "Ice is therefore less dense: less mass in the same volume.",
      "Anything less dense than liquid water sits on top of it.",
    ],
  },
  {
    id: "bicycle",
    title: "Bicycle Balance",
    setting: "A bike on a street",
    prompt: "How does a bicycle stay upright? Explain it from scratch.",
    example:
      "A rep sounds like: While it moves, tiny steers keep the wheels under you, like stepping under a falling object.",
    reference: [
      "A moving bike is easier to keep under its mass by small steers.",
      "If it starts to lean, the rider (and geometry) turns slightly that way so the wheels catch it.",
      "At a stop you put a foot down because that trick needs some speed.",
    ],
  },
  {
    id: "anc-headphones",
    title: "Noise-Cancelling Headphones",
    setting: "On a plane",
    prompt: "How do noise-cancelling headphones work? Explain it from scratch.",
    example:
      "A rep sounds like: A mic hears the drone. The headphones play the opposite wiggle so the two waves cancel.",
    reference: [
      "A mic on the cup hears the outside drone.",
      "Electronics make a sound wave that is the opposite of that drone.",
      "When opposite waves meet at your ear, the drone gets quieter.",
    ],
  },
];

export function getRebuild(id: string): RebuildExercise | undefined {
  return REBUILDS.find((e) => e.id === id);
}
