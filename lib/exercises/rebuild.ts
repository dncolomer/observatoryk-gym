export type RebuildExercise = {
  id: string;
  title: string;
  setting: string;
  prompt: string;
  example: string;
  hook: string;
  habits: string[];
  essentials: string[];
  blocks: { id: string; title: string; gold: boolean }[];
};

function r(
  id: string,
  title: string,
  setting: string,
  prompt: string,
  hook: string,
  example: string,
  habits: string[],
  blocks: [string, boolean][],
): RebuildExercise {
  return {
    id,
    title,
    setting,
    prompt,
    example,
    hook,
    habits,
    essentials: blocks.map(([title]) => title),
    blocks: blocks.map(([title, gold], i) => ({
      id: `${id}-b${i + 1}`,
      title,
      gold,
    })),
  };
}

export const REBUILDS: RebuildExercise[] = [
  r(
    "hotel-checkin",
    "Hotel Check-In",
    "Front desk",
    "Tap 4 habits to drop. Then pick the 3 blocks that still work.",
    "Strip hotel check-in to 3 blocks.",
    "Keep: ID, key, room. Drop: loyalty speech, upsell.",
    [
      "Read the loyalty script",
      "Ask about every upgrade",
      "Print a welcome booklet",
      "Wait for a manager stamp",
    ],
    [
      ["Photo ID", true],
      ["Room key that opens the door", true],
      ["Room number", true],
      ["Scented lobby towel", false],
      ["Chocolate on the pillow", false],
    ],
  ),
  r(
    "grocery-checkout",
    "Grocery Checkout",
    "Busy store",
    "Tap 4 habits to drop. Then pick the 3 blocks that still work.",
    "Rebuild grocery checkout from 3 blocks.",
    "Keep: scan, pay, bag. Drop: paper ads.",
    [
      "Hand out paper coupons",
      "Ask about a store card twice",
      "Print a long receipt",
      "Offer a branded tote",
    ],
    [
      ["Scan each item", true],
      ["Take payment", true],
      ["Bag the food", true],
      ["Play store radio ads", false],
      ["Stamp a punch card", false],
    ],
  ),
  r(
    "doctor-wait",
    "Doctor Waiting Room",
    "Clinic",
    "Tap 4 habits to drop. Then pick the 3 blocks that still work.",
    "Rebuild a clinic wait from 3 blocks.",
    "Keep: check in, wait list, call name. Drop: TV ads.",
    [
      "Loop TV ads",
      "Fill a 4-page paper form twice",
      "Hide the wait time",
      "Stack old magazines",
    ],
    [
      ["Confirm the appointment", true],
      ["A visible wait list", true],
      ["Call the patient by name", true],
      ["A fish tank", false],
      ["A gift shop", false],
    ],
  ),
  r(
    "gym-membership",
    "Gym Membership",
    "Local gym",
    "Tap 4 habits to drop. Then pick the 3 blocks that still work.",
    "Rebuild a gym from 3 blocks.",
    "Keep: door, floor, shower. Drop: smoothie upsell.",
    [
      "Hard-sell a smoothie plan",
      "Lock classes behind an app",
      "Photo every visit for social",
      "Force a 24-month contract",
    ],
    [
      ["A door that opens for members", true],
      ["A floor with weights", true],
      ["A working shower", true],
      ["A branded water bottle", false],
      ["A lobby TV wall", false],
    ],
  ),
  r(
    "airline-boarding",
    "Airline Boarding",
    "Gate 22",
    "Tap 4 habits to drop. Then pick the 3 blocks that still work.",
    "Rebuild boarding from 3 blocks.",
    "Keep: ticket, seat, bag size. Drop: 12 groups.",
    [
      "Call 12 boarding groups",
      "Sell extra legroom at the gate",
      "Play a 4-minute safety video twice",
      "Queue people in a snake with no signs",
    ],
    [
      ["A valid ticket", true],
      ["A seat number", true],
      ["A bag that fits", true],
      ["A souvenir pin", false],
      ["A lounge coupon", false],
    ],
  ),
  r(
    "restaurant-order",
    "Restaurant Ordering",
    "Weeknight",
    "Tap 4 habits to drop. Then pick the 3 blocks that still work.",
    "Rebuild ordering from 3 blocks.",
    "Keep: menu, order, pay. Drop: upsell dessert twice.",
    [
      "Read specials from a long card",
      "Upsell dessert twice",
      "Ask for a review at the table",
      "Hide prices in a QR maze",
    ],
    [
      ["A readable menu", true],
      ["A way to place the order", true],
      ["A way to pay", true],
      ["A table candle show", false],
      ["A branded selfie wall", false],
    ],
  ),
  r(
    "apartment-rent",
    "Apartment Renting",
    "City listing",
    "Tap 4 habits to drop. Then pick the 3 blocks that still work.",
    "Rebuild renting from 3 blocks.",
    "Keep: price, keys, lease. Drop: staged fruit bowls.",
    [
      "Stage fruit bowls for photos",
      "Hide the real rent in fees",
      "Require a 20-page bio",
      "Show the unit at night only",
    ],
    [
      ["Clear monthly price", true],
      ["Keys that work", true],
      ["A signed lease", true],
      ["A virtual doorman app", false],
      ["A rooftop yoga pitch", false],
    ],
  ),
  r(
    "daily-commute",
    "Daily Commute",
    "Home to work",
    "Tap 4 habits to drop. Then pick the 3 blocks that still work.",
    "Rebuild a commute from 3 blocks.",
    "Keep: leave time, route, arrive. Drop: 6 app pings.",
    [
      "Check 4 traffic apps",
      "Stop for a third coffee",
      "Replay the same podcast twice",
      "Change routes for no reason",
    ],
    [
      ["A leave-by time", true],
      ["One chosen route", true],
      ["A way to arrive", true],
      ["A dashboard figurine", false],
      ["A loyalty coffee stamp", false],
    ],
  ),
  r(
    "job-interview",
    "Job Interview",
    "Conference room",
    "Tap 4 habits to drop. Then pick the 3 blocks that still work.",
    "Rebuild an interview from 3 blocks.",
    "Keep: role, proof, next step. Drop: trick questions.",
    [
      "Ask trick riddles",
      "Talk for 20 minutes first",
      "Judge the handshake only",
      "Skip explaining the job",
    ],
    [
      ["What the role is", true],
      ["Proof they can do it", true],
      ["A clear next step", true],
      ["A branded notepad gift", false],
      ["A personality quiz", false],
    ],
  ),
  r(
    "parent-teacher",
    "Parent-Teacher Talk",
    "10 minutes",
    "Tap 4 habits to drop. Then pick the 3 blocks that still work.",
    "Rebuild a conference from 3 blocks.",
    "Keep: one win, one gap, one plan. Drop: grade dumps.",
    [
      "Read every grade aloud",
      "Blame the child for 8 minutes",
      "Skip a next step",
      "Talk only about the class pet",
    ],
    [
      ["One thing going well", true],
      ["One gap to work on", true],
      ["One plan for next week", true],
      ["A class T-shirt sale", false],
      ["A long slideshow", false],
    ],
  ),
  r(
    "laundry-day",
    "Laundry Day",
    "One load",
    "Tap 4 habits to drop. Then pick the 3 blocks that still work.",
    "Rebuild laundry from 3 blocks.",
    "Keep: sort, wash, dry. Drop: 12 detergent types.",
    [
      "Buy 12 detergents",
      "Iron every sock",
      "Wash one shirt alone",
      "Leave wet clothes overnight",
    ],
    [
      ["Sort dirty from clean", true],
      ["Run a wash", true],
      ["Dry and put away", true],
      ["Scent beads", false],
      ["A folding video", false],
    ],
  ),
  r(
    "movie-night",
    "Movie Night at Home",
    "Friday",
    "Tap 4 habits to drop. Then pick the 3 blocks that still work.",
    "Rebuild movie night from 3 blocks.",
    "Keep: pick a film, start, sit. Drop: 40-minute scroll.",
    [
      "Scroll 40 minutes",
      "Argue over snacks first",
      "Pause for every phone ping",
      "Start three films then quit",
    ],
    [
      ["Pick one film", true],
      ["Press play", true],
      ["Sit through it", true],
      ["A surround-sound demo", false],
      ["A themed popcorn bar", false],
    ],
  ),
];

export function getRebuild(id: string): RebuildExercise | undefined {
  return REBUILDS.find((e) => e.id === id);
}
