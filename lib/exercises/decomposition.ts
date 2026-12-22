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
  reference: DecompRef;
};

export const DECOMPOSITIONS: DecompExercise[] = [
  {
    id: "k17-override",
    title: "K-17 Manual Override",
    setting: "Observatory-K · June 2177",
    prompt:
      "Operators who want clearance on panel K-17 must be able to take the sector by hand if Extropic control drops. Sketch the system that makes that takeover safe: what has to exist, what must stay true during the handoff, and how the bay fails if someone grabs the panel too early or too late.",
    hint: "Think sensing, authority, and the physical actuators behind the glass.",
    reference: {
      parts: [
        "Live sector state replica independent of the sphere controller",
        "Hard interlock that proves Extropic output is absent or contested",
        "Human-scale actuators for mirrors, valves, and dump shutters",
        "Audit log that records who took the panel and at what tick",
        "Fallback cooling path that does not need the dropped controller",
      ],
      constraints: [
        "Handoff window measured in seconds, not minutes",
        "No dual-write: either silicon or the operator owns each actuator",
        "Clearance is per-operator, not a shared bay password",
        "Panel must remain usable in a power-brown bay",
      ],
      failures: [
        "Split-brain: both controller and operator believe they own a valve",
        "Stale replica so the operator steers from a past state",
        "Interlock false-negative lets a grab while silicon is still live",
        "Operator fatigue: takeover without a bound timebox",
        "Actuator lag that the mental model does not include",
      ],
    },
  },
  {
    id: "district-heat",
    title: "District Cooling During a Heat Dome",
    setting: "Coastal city · present day",
    prompt:
      "A 400,000-person district runs chilled water from two plants into a loop of towers, hospitals, and metro stations. A ten-day heat dome is forecast, one plant is already at 90% load, and a river intake is warming. Break the system apart before you touch a single setpoint.",
    hint: "Follow the water, the electrons, and the people who cannot leave.",
    reference: {
      parts: [
        "Two chiller plants and their river or seawater intakes",
        "Distribution loop, valves, and building heat exchangers",
        "Priority loads: hospitals, data rooms, metro, housing",
        "Grid feeders and on-site generation for the plants",
        "Operators, duty roster, and public messaging",
      ],
      constraints: [
        "River temperature caps plant COP and capacity",
        "Pipe velocity and delta-T limits",
        "Hospital indoor temp is not negotiable past a clinical threshold",
        "Nighttime recovery window shrinks as wet-bulb rises",
        "Fuel and spare parts on a ten-day clock",
      ],
      failures: [
        "Intake fouling or thermal plume recirculation",
        "Valve hunting that starves a downstream hospital",
        "Grid brownout trips both plants together",
        "Fairness collapse: affluent towers keep cooling, clinics do not",
        "Operator error during a rushed rezone",
      ],
    },
  },
  {
    id: "hospital-power",
    title: "Hospital Island Mode",
    setting: "Regional trauma center",
    prompt:
      "A trauma hospital must ride through a 12-hour grid outage that starts at 02:10. Diesel is on site, the automatic transfer switch has a known sticky history, and two ORs are mid-case. Decompose the power and clinical system you would actually have to run.",
    hint: "Separate electrons from oxygen, suction, and people flow.",
    reference: {
      parts: [
        "Utility feed, ATS, diesel gensets, and fuel day-tank",
        "Essential vs nonessential panels",
        "Clinical islands: OR, ICU, imaging, pharmacy cold chain",
        "Medical gas, suction, and HVAC for isolation rooms",
        "Staff, porters, and diversion protocol with neighboring hospitals",
      ],
      constraints: [
        "ATS must transfer inside the UPS ride-through window",
        "Generator derate in heat and at altitude",
        "Fuel logistics after hour 8",
        "Sterile field and anesthesia cannot pause for a panel swap",
        "Life-safety codes on egress lighting and fire pumps",
      ],
      failures: [
        "Sticky ATS leaves the house dark after UPS dies",
        "Nuisance trips when HVAC and imaging restart together",
        "Fuel contamination or air-locked day-tank",
        "Cold-chain drift in blood and vaccines",
        "Diversion lag while two ORs are still open",
      ],
    },
  },
  {
    id: "constellation",
    title: "Constellation Avoidance",
    setting: "LEO operator desk",
    prompt:
      "A 400-sat optical constellation shares sun-sync orbits with debris and two rival fleets. Conjunction alerts arrive with 12 to 36 hours of notice, propulsion is cold-gas with a tight budget, and optical payloads hate extra jitter. Decompose the collision-avoidance system, not the astrodynamics textbook.",
    hint: "Data, decision, burn, and the fleet that still has to take pictures.",
    reference: {
      parts: [
        "Catalog, owner ephemerides, and covariance quality",
        "Screening pipeline and human-on-loop desk",
        "Propulsion, attitude control, and payload settle time",
        "Cross-owner coordination channel",
        "On-board safe-mode if a burn is missed",
      ],
      constraints: [
        "Delta-v budget per year and per plane",
        "Alert lead time vs ground-pass geometry",
        "Keep-out volumes that grow with covariance",
        "Payload outage cost during a slew or settle",
        "Regulatory reporting after a close approach",
      ],
      failures: [
        "Late or optimistic covariance hides a real hit",
        "Two operators both dodge into the same corridor",
        "Burn abort leaves the sat in a worse relative path",
        "Ground-pass gap so the command never uplinks",
        "Safe-mode tumble that creates a new conjunction",
      ],
    },
  },
  {
    id: "flood-plant",
    title: "Flooded Treatment Plant",
    setting: "River city · 1-in-50 flood",
    prompt:
      "The municipal plant sits one terrace above the river. Forecasts say water will overtop the low wall in 18 hours. Raw water is still drinkable today. Break down how you keep a city on water, or how you fail in a controlled way.",
    hint: "Inlet, process, finished water, and the pumps that fight the river.",
    reference: {
      parts: [
        "Intake, screens, and raw-water pumps",
        "Clarifiers, filters, disinfection, and residuals handling",
        "Finished-water tanks and distribution pumps",
        "Flood wall, site drainage, and electrical rooms",
        "Boil-water authority, tankers, and hospital tie-ins",
      ],
      constraints: [
        "Electrical rooms flood first and take the plant with them",
        "Filters cannot be restarted dirty after a crash stop",
        "Distribution pressure must stay positive to keep sewage out",
        "Chemical deliveries may not reach the site",
        "Public notice lead time before a boil order",
      ],
      failures: [
        "Intake silt burst that blinds screens",
        "Loss of disinfection while tanks still look full",
        "Backflow into the grid when pumps stop",
        "Staff cannot reach the plant through flooded roads",
        "Late boil order after contaminated water has already shipped",
      ],
    },
  },
];

export function getDecomp(id: string): DecompExercise | undefined {
  return DECOMPOSITIONS.find((e) => e.id === id);
}
