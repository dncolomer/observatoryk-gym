export type RebuildExercise = {
  id: string;
  title: string;
  setting: string;
  prompt: string;
  constraints: string[];
  reference: string;
};

export const REBUILDS: RebuildExercise[] = [
  {
    id: "heat-pump",
    title: "Heat Pump",
    setting: "Mechanism from scratch",
    prompt:
      "Explain how a vapor-compression heat pump moves heat from a cold space to a warm space using less electrical energy than the heat delivered. Start from the working fluid and the four hardware pieces. No slogans. Name the state of the fluid at each step.",
    constraints: [
      "You may assume an ideal cycle, but say where real machines leak efficiency.",
      "Do not lean on 'it just pumps heat' without a pressure story.",
    ],
    reference:
      "A working fluid loops through four states. In the evaporator it is a low-pressure liquid-vapor mix. Heat from the cold side boils it; the vapor leaves slightly superheated. The compressor raises that vapor's pressure and temperature so it is now hotter than the warm sink; this is where most of the electrical work enters. In the condenser the high-pressure vapor dumps heat to the warm side and condenses to a liquid. An expansion valve (or capillary) drops the liquid's pressure; flashing cools it below the cold source so it can boil again. Heat is not created. Work raises the fluid's temperature enough to reject heat uphill. Real COP falls with a larger lift, with pressure drop in the lines, with compressor inefficiency, and with defrost. A heat pump is a refrigerator with the useful side flipped: same loop, opposite room of interest.",
  },
  {
    id: "signatures",
    title: "Public-Key Signatures",
    setting: "Mechanism from scratch",
    prompt:
      "Rebuild how a public-key signature lets a stranger check that a message came from a key holder and was not altered, without a shared secret. Walk from keypair to verify. Say what is public, what must stay private, and what a forger still cannot do.",
    constraints: [
      "Hash-then-sign is allowed. Say why we hash.",
      "You do not need a named curve. You do need the one-way trap.",
    ],
    reference:
      "A signer holds a keypair: a private exponent (or scalar) that never leaves the device, and a public key anyone may copy. To sign, the signer hashes the message to a fixed-size digest, then applies the private trapdoor to that digest, producing a signature blob. Verification uses only the public key, the message, and the blob: recompute the hash, run the public operation, and check that it matches the digest (or an equivalent check on the curve). Forgery without the private key is hard because inverting the public map is modeled as infeasible. Integrity comes from the hash: a flipped bit in the message yields a different digest, so the check fails. Public-key encryption is a different use of similar math (anyone encrypts, only the holder decrypts). Signatures flip the confidentiality direction: only the holder can produce, anyone can check. Replay and identity still need context (what was signed, and whose public key this is).",
  },
  {
    id: "station-keeping",
    title: "Orbital Station-Keeping",
    setting: "Mechanism from scratch",
    prompt:
      "Rebuild why a satellite in a 'fixed' GEO slot, or a tight LEO plane, still has to burn. Start from the forces that walk it off station, then the sensing and the small maneuvers that put it back. Keep the propellant budget in view.",
    constraints: [
      "GEO and LEO may differ. Pick one and be explicit, or contrast both.",
      "Attitude control is not station-keeping unless you say how they couple.",
    ],
    reference:
      "Keplerian orbits are a first cut. Real Earth gravity is lumpy (J2 and higher), the Sun and Moon tug, solar radiation pressure pushes on area, and in LEO residual atmosphere drags. In GEO those perturbations walk a slot in longitude and inclination: the satellite would leave its assigned box. In LEO, drag lowers perigee and differential drag splits a constellation. Station-keeping senses state (GNSS, ranging, or ground angles), predicts the walk, and fires small delta-v (chemical, electric, or cold gas) to cancel the secular terms, often as paired burns so eccentricity does not grow. Inclination (north-south) in GEO is the expensive axis; east-west is cheaper but tighter legally. Propellant, or electric power and thruster life, is the clock on the mission. Missed burns do not immediately fall out of the sky; they accumulate until the box or the plane is lost. Collision-avoidance burns are extra, not the routine keep-in-box plan.",
  },
  {
    id: "tcp-cc",
    title: "TCP Congestion Control",
    setting: "Mechanism from scratch",
    prompt:
      "Rebuild how classic TCP decides how fast to send without a message from the routers about queue depth. Start from the window, the ACK clock, slow start, and what a loss event means. Then say what breaks when the path is wireless or a long fat pipe.",
    constraints: [
      "You may name Reno, CUBIC, or BBR as a variant, but first explain the shared idea.",
      "Flow control (receiver window) is not congestion control. Separate them.",
    ],
    reference:
      "The sender maintains a congestion window (cwnd): how much unacked data may be in flight. ACKs clock new sends. Slow start grows cwnd exponentially (roughly doubling per RTT) to probe capacity. After a threshold, congestion avoidance grows much more slowly (about one MSS per RTT in Reno). A timeout or triple-duplicate ACK is treated as a congestion signal: the network dropped or severely delayed a packet, so cwnd is cut (multiplicative decrease) and the sender slows down. Fast retransmit / fast recovery avoid waiting a full timeout when duplicates suggest a single hole. Flow control is a separate receiver window so the sender does not overrun the far buffer. Classic loss-based control mistakes wireless errors and bufferbloat for congestion, underfills long fat pipes after a cut, and fights itself in synchronized flows. Delay- and model-based variants (CUBIC, BBR) change the growth rule or estimate bottleneck bandwidth, but still live on a closed loop of send, sense, and back off.",
  },
  {
    id: "gps-fix",
    title: "GPS Fix",
    setting: "Mechanism from scratch",
    prompt:
      "Rebuild how a receiver on Earth gets a position from satellites it does not command. Start from time of flight and why a cheap clock still works. Get to four satellites without waving at 'trilateration' as a magic word.",
    constraints: [
      "Mention that the satellites carry good clocks and the receiver does not.",
      "Ionosphere and geometry (DOP) belong in the gap list, not the core loop.",
    ],
    reference:
      "Each satellite broadcasts its ephemeris and the time the signal left, on a known code. The receiver copies the code and measures delay, which is range plus the receiver's clock error (a pseudorange). Three perfect ranges would intersect at a point if the receiver clock were perfect; it is not, so a fourth satellite supplies the extra unknown (receiver time offset). Solving the four pseudorange equations yields x, y, z, and clock bias. The satellites' clocks are steered from the ground; relativity is corrected in the broadcast model. After the first fix, tracking continues by following code and carrier. Geometric dilution of precision says clustered satellites give a sloppy intersection. Ionosphere, troposphere, multipath, and spoofing all bias delay. The core loop is still: measure four delays, subtract a shared clock error, intersect.",
  },
];

export function getRebuild(id: string): RebuildExercise | undefined {
  return REBUILDS.find((e) => e.id === id);
}
