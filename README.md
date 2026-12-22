# Observatory-K Thinking Gym

A local-first, mobile-friendly PWA for unassisted cognitive workouts. Think of it as Strong or Strava for thinking: bounded sets, real resistance, a private log. It is **not** quizzes, trivia, or streak guilt.

**Think Out Loud is the default.** Every set wants you talking through the problem. The mic drives a live energy ring. Silence gets a nudge. Speech, when the browser allows it, lands as a local transcript. Nothing leaves the device.

A **Music** toggle in the top bar starts a built-in Web Audio focus loop (no MP3 files, nothing downloaded). It ducks while you are speaking. Set start, simulation steps, and Set Complete play short tactile cues.

## Why a gym

Physical gyms showed up when daily life stopped requiring labor. AI made a lot of mental labor optional. This is a place to keep the skill anyway: short, timed, AI-free sets with a clear-headed payoff after you commit.

Lore is light. Observatory-K, June 2177, 83 years after the Dyson sphere came on. Extropic chips run the sphere. Operators who want manual override on panels like K-17 train in the Cognitive Conditioning Bay. The UI is the bay interior: activity rings and a neural relay well, not the sphere hull.

## The four lifts

1. **Systems Tracing (Conditioning)**  
   Inspect a tiny deterministic machine at t=0, predict t=2 in your head, then run the simulation and read the delta.
2. **Decomposition (Compound)**  
   Cut a messy system into parts, constraints, and failure modes. Compare against a reference after you commit.
3. **First-Principles Rebuild (Strength)**  
   Rebuild a mechanism from a blank slate. Sit your model next to a tight reference.
4. **Fermi Estimation (Endurance)**  
   Bracket an unknown with a written chain and a low / best / high. Then see the order of magnitude.

You can also **+ Log real-world rep** for unassisted thinking you did outside the app.

## Privacy

- Training log: `localStorage` on this device only
- Voice: live waveform + optional in-memory replay of the current set
- Transcript: Web Speech API when present, never uploaded
- Badge: **Local-only · 0 bytes leave this device**
- Export / import JSON in Settings

No accounts. No analytics. No backend.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build
npm start
```

## Host under `/gym`

Set `NEXT_PUBLIC_BASE_PATH=/gym` at build time so the app mounts at `https://observatory-k.com/gym` (or any reverse proxy prefix).

```bash
NEXT_PUBLIC_BASE_PATH=/gym npm run build
```

Default is `""` (serves at `/`).

## Stack

Next.js (App Router), TypeScript, Tailwind CSS, PWA manifest. MIT licensed.

Quiet mode is there if you cannot speak or the mic is denied. The hero path is still: **talk it through out loud.**
