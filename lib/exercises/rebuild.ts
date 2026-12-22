export type RebuildExercise = {
  id: string;
  title: string;
  setting: string;
  prompt: string;
  example: string;
  habits: string[];
  essentials: string[];
};

export const REBUILDS: RebuildExercise[] = [
  {
    id: "hotel-checkin",
    title: "Hotel Check-In",
    setting: "A busy lobby",
    prompt:
      "Rethink a hotel check-in. Tap habits to strip, then pick 3 essentials.",
    example: "Strip the queue and paper forms. Keep verify guest, unlock room, clear arrival.",
    habits: ["Front desk queue", "Plastic keycard", "Fixed 3 PM time", "Paper registration"],
    essentials: [
      "Verify guest",
      "Unlock room",
      "Clear arrival time",
      "Direct help",
      "Simple payment",
    ],
  },
  {
    id: "thermostat",
    title: "Room Thermostat",
    setting: "Your house",
    prompt:
      "Rethink how a room stays warm. Tap habits to strip, then pick 3 essentials.",
    example: "Strip leave-it-on-all-day. Keep sense the room, compare, turn heat.",
    habits: [
      "Leave it on all day",
      "Guess the weather",
      "Open a window instead",
      "Wait until you freeze",
    ],
    essentials: [
      "Sense the room",
      "Compare to a set point",
      "Turn heat on",
      "Turn heat off",
      "Stop before overshoot",
    ],
  },
  {
    id: "bicycle",
    title: "Bicycle Balance",
    setting: "A bike on a street",
    prompt:
      "Rethink how a bike stays upright. Tap habits to strip, then pick 3 essentials.",
    example: "Strip training wheels as the only answer. Keep speed, small steers, catch the lean.",
    habits: [
      "Training wheels forever",
      "Sit perfectly still",
      "Look down at the front wheel",
      "Hold the bars rigid",
    ],
    essentials: [
      "Keep some speed",
      "Tiny steers",
      "Catch the lean",
      "Put a foot down when stopped",
      "Look where you want to go",
    ],
  },
  {
    id: "anc-headphones",
    title: "Noise-Cancelling Headphones",
    setting: "On a plane",
    prompt:
      "Rethink noise-cancelling. Tap habits to strip, then pick 3 essentials.",
    example: "Strip thicker foam as the whole trick. Keep hear the drone, play the opposite.",
    habits: [
      "Just add thicker foam",
      "Turn music louder",
      "Cover your ears with hands",
      "Ignore the engine drone",
    ],
    essentials: [
      "Hear the outside drone",
      "Make the opposite wave",
      "Meet at the ear",
      "Seal the cup",
      "Let you still hear speech",
    ],
  },
];

export function getRebuild(id: string): RebuildExercise | undefined {
  return REBUILDS.find((e) => e.id === id);
}
