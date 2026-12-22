export type FermiExercise = {
  id: string;
  title: string;
  setting: string;
  quantity: string;
  unit: string;
  notes: string;
  benchmarkLog10: number;
  benchmarkLabel: string;
  chain: string[];
};

export const FERMIS: FermiExercise[] = [
  {
    id: "sphere-skin",
    title: "Inner Skin Mass",
    setting: "Observatory-K lore problem",
    quantity:
      "Order of magnitude of the mass of a 1 mm steel-density coating on the inner face of a Dyson sphere at 1 AU.",
    unit: "kg",
    notes:
      "Treat the sphere as a thin shell at Earth's orbital radius. Density like mild steel is enough. You are after the exponent, not a materials spec.",
    benchmarkLog10: 24,
    benchmarkLabel: "about 10^24 kg (a few thousandths of an Earth mass)",
    chain: [
      "Radius r ~ 1.5e11 m, area 4 pi r^2 ~ 3e23 m^2.",
      "Thickness 1 mm = 1e-3 m, volume ~ 3e20 m^3.",
      "Steel ~ 8e3 kg/m^3, mass ~ 2e24 kg? Wait: 3e23 * 1e-3 = 3e20 m^3 * 8e3 = 2.4e24 kg.",
      "4 pi r^2 with r=1.5e11: r^2=2.25e22, 4pi~12, area~2.8e23 m^2. Volume 2.8e20 m^3 * 8e3 = 2e24 kg.",
      "A more careful 4 pi (1.496e11)^2 is 2.8e23 m^2, times 1e-3 times 7870 ~ 2.2e24 kg, so 10^24.",
      "If someone used 1 AU as 1e11 m they land near 10^23. The intended bracket is 10^23 to 10^25. Headline 10^24 kg.",
    ],
  },
  {
    id: "dc-water",
    title: "Gigawatt Campus Water",
    setting: "Present-day engineering",
    quantity:
      "Liters of water evaporated per day to reject 1 GW of IT heat with evaporative cooling, roughly.",
    unit: "L/day",
    notes:
      "Assume most heat leaves as latent heat of vaporization. Ignore fancy reuse. You want a daily order of magnitude.",
    benchmarkLog10: 7,
    benchmarkLabel: "about 10^7 L/day (tens of megaliters)",
    chain: [
      "1 GW = 1e9 J/s. Over a day: 1e9 * 86400 ~ 8.6e13 J/day.",
      "Latent heat of water ~ 2.3e6 J/kg, so mass ~ 8.6e13 / 2.3e6 ~ 4e7 kg/day.",
      "1 kg ~ 1 L, so ~ 4e7 L/day.",
      "PUE and dry coolers change this by a small factor, not an order, unless the plant is fully dry.",
      "Bracket: 10^7 L/day is the exponent people remember; 4e7 is the central.",
    ],
  },
  {
    id: "iss-ke",
    title: "ISS Kinetic Energy",
    setting: "Orbital mechanics",
    quantity: "Kinetic energy of the International Space Station in LEO, in joules.",
    unit: "J",
    notes:
      "Mass is a few hundred tonnes. Speed is the usual LEO number. Air drag is not the point.",
    benchmarkLog10: 12,
    benchmarkLabel: "about 10^12 J (a few terajoules)",
    chain: [
      "Mass ~ 4e5 kg (order 400 t).",
      "LEO speed ~ 7.7e3 m/s, v^2 ~ 6e7.",
      "KE = 1/2 m v^2 ~ 0.5 * 4e5 * 6e7 ~ 1e13 J.",
      "Using 420 t and 7.66 km/s gives ~ 1.2e13 J.",
      "Order of magnitude: 10^13 J. A looser mass guess (100 t) still sits at 10^12.",
    ],
  },
  {
    id: "containers",
    title: "Boxes on the Water",
    setting: "Global logistics",
    quantity:
      "How many twenty-foot-equivalent containers are on ships at sea at a typical moment?",
    unit: "TEU",
    notes:
      "Think fleet size, utilization, and that not every box is on a ship. A factor-of-ten bracket is a pass.",
    benchmarkLog10: 7,
    benchmarkLabel: "about 10^7 TEU at sea (order of ten million)",
    chain: [
      "Global container fleet capacity is order 25e6 TEU.",
      "A large fraction is full and moving; some sit at berth or idle.",
      "Transit time of weeks vs port time of days suggests more than half the moving fleet is at sea.",
      "Published snapshots sit around 15e6 TEU 'in transit' depending on definition; at-sea is a bit lower.",
      "10^7 TEU is the honest exponent. 10^6 is light. 10^8 would be more boxes than exist.",
    ],
  },
  {
    id: "paper-words",
    title: "Dense Paper",
    setting: "Desk endurance",
    quantity:
      "Words in a 30-page dense technical paper (two-column, figures included as pages).",
    unit: "words",
    notes:
      "You are calibrating reading load, not typesetting. Count the paper as it lands on a desk.",
    benchmarkLog10: 4,
    benchmarkLabel: "about 10^4 words (roughly 8k to 15k)",
    chain: [
      "A dense two-column page is ~ 800 to 1200 words if it is all text.",
      "Figures, headers, and references cut that. Use ~ 400 to 700 words/page averaged.",
      "30 pages * 500 words ~ 1.5e4 words.",
      "A lighter paper with big plots drops toward 8e3.",
      "Order of magnitude is 10^4 words.",
    ],
  },
];

export function getFermi(id: string): FermiExercise | undefined {
  return FERMIS.find((e) => e.id === id);
}
