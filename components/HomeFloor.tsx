"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { GuideSheet } from "@/components/GuideSheet";
import { LiftArt } from "@/components/LiftArt";
import { LogSheet } from "@/components/LogSheet";
import { gymAudio } from "@/lib/audio";
import { catalogFor, LIFT_ORDER } from "@/lib/catalog";
import { withBasePath } from "@/lib/paths";
import { LIFT_META, type LiftId } from "@/lib/types";

function RailBtn({
  label,
  active,
  onClick,
  children,
}: {
  label: string;
  active?: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button type="button" onClick={onClick} className="flex w-12 flex-col items-center gap-1">
      <span
        className={`grid h-12 w-12 place-items-center rounded-full border text-sm font-semibold backdrop-blur-md ${
          active
            ? "border-accent bg-accent/25 text-accent-ice"
            : "border-white/15 bg-black/40 text-[#f2f7ff]"
        }`}
      >
        {children}
      </span>
      <span className="text-[10px] font-medium text-[#f2f7ff]/85">{label}</span>
    </button>
  );
}

export function HomeFloor() {
  const search = useSearchParams();
  const scroller = useRef<HTMLDivElement>(null);
  const [slide, setSlide] = useState(0);
  const [pick, setPick] = useState<Record<LiftId, number>>({
    systems: 0,
    decomposition: 0,
    rebuild: 0,
    fermi: 0,
  });
  const [fade, setFade] = useState<LiftId | null>(null);
  const [music, setMusic] = useState(false);
  const [guide, setGuide] = useState(false);
  const [logOpen, setLogOpen] = useState(false);

  useEffect(() => {
    setMusic(gymAudio.isOn());
    const want = search.get("lift") as LiftId | null;
    if (want && LIFT_ORDER.includes(want)) {
      const i = LIFT_ORDER.indexOf(want);
      setSlide(i);
      requestAnimationFrame(() => {
        scroller.current?.scrollTo({ top: i * (scroller.current.clientHeight || 0) });
      });
    }
  }, [search]);

  const onScroll = () => {
    const el = scroller.current;
    if (!el) return;
    const i = Math.round(el.scrollTop / Math.max(1, el.clientHeight));
    setSlide(Math.max(0, Math.min(LIFT_ORDER.length - 1, i)));
  };

  const lift = LIFT_ORDER[slide];
  const activeItems = catalogFor(lift);
  const activeEx = activeItems[pick[lift] % activeItems.length];

  const shuffle = (id: LiftId) => {
    const n = catalogFor(id).length;
    setFade(id);
    window.setTimeout(() => {
      setPick((p) => ({ ...p, [id]: (p[id] + 1) % n }));
      setFade(null);
    }, 160);
  };

  return (
    <div className="relative h-[var(--gym-h)] max-h-[var(--gym-h)] w-full overflow-hidden bg-[#04080f]">
      <div ref={scroller} className="snap-feed h-full w-full" onScroll={onScroll}>
        {LIFT_ORDER.map((id, i) => {
          const items = catalogFor(id);
          const ex = items[pick[id] % items.length];
          return (
            <section
              key={id}
              className="relative h-[var(--gym-h)] w-full snap-start snap-always"
            >
              <LiftArt lift={id} className="absolute inset-0 h-full w-full" />
              <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(4,8,15,0.72)_0%,rgba(4,8,15,0.12)_28%,rgba(4,8,15,0.2)_58%,rgba(4,8,15,0.92)_100%)]" />

              <div className="absolute left-4 top-[max(0.7rem,env(safe-area-inset-top))] z-10">
                <p className="text-[13px] font-semibold tracking-wide text-[#f2f7ff]/90">
                  Thinking Gym
                </p>
              </div>
              <div className="absolute right-4 top-[max(0.75rem,env(safe-area-inset-top))] z-10">
                <p className="font-mono text-[12px] text-[#f2f7ff]/75">{i + 1} / 4</p>
              </div>

              <div className="absolute right-3 bottom-[168px] z-10 flex flex-col items-center gap-3.5">
                <RailBtn
                  label="Music"
                  active={music}
                  onClick={async () => setMusic(await gymAudio.toggleMusic())}
                >
                  ♫
                </RailBtn>
                <RailBtn label="Shuffle" onClick={() => shuffle(id)}>
                  ↻
                </RailBtn>
                <RailBtn label="Guide" onClick={() => setGuide(true)}>
                  ?
                </RailBtn>
                <RailBtn label="Log" onClick={() => setLogOpen(true)}>
                  ≡
                </RailBtn>
              </div>

              <div
                className={`absolute inset-x-0 bottom-0 z-10 px-4 pb-[max(0.85rem,env(safe-area-inset-bottom))] pt-16 transition-opacity duration-150 ${
                  fade === id ? "opacity-0" : "opacity-100"
                }`}
              >
                <p className="inline-flex rounded-full border border-accent/40 bg-accent/15 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-accent-ice">
                  {LIFT_META[id].name}
                </p>
                <h1 className="mt-2 max-w-[17.5rem] text-[30px] font-bold leading-[1.05] tracking-tight text-[#f2f7ff]">
                  {ex.title}
                </h1>
                <p className="mt-1.5 max-w-[16rem] text-[16px] leading-snug text-[#d7e6f8]">
                  {ex.hook}
                </p>
                <Link
                  href={withBasePath(`/lift/${id}/${ex.id}`)}
                  className="btn-primary mt-4 flex h-14 w-full items-center justify-center rounded-full text-lg"
                >
                  Start
                </Link>
              </div>
            </section>
          );
        })}
      </div>

      {guide && (
        <GuideSheet lift={lift} example={activeEx.example} onClose={() => setGuide(false)} />
      )}
      {logOpen && <LogSheet onClose={() => setLogOpen(false)} />}
    </div>
  );
}
