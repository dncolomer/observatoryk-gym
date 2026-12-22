"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { GuideSheet } from "@/components/GuideSheet";
import { LiftArt } from "@/components/LiftArt";
import { LiftIcon, LIFT_BADGE } from "@/components/LiftIcon";
import { ThinkingAnalytics } from "@/components/ThinkingAnalytics";
import { gymAudio } from "@/lib/audio";
import {
  FEED_COUNT,
  interleavedFeed,
  shuffleFeed,
  type FeedItem,
} from "@/lib/catalog";
import { withBasePath } from "@/lib/paths";
import type { LiftId } from "@/lib/types";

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
        className={`grid h-12 w-12 place-items-center rounded-none border text-sm font-semibold backdrop-blur-md ${
          active
            ? "border-[#5aaeff]/40 bg-accent/25 text-accent-ice"
            : "border-sky-300/25 bg-black/40 text-[#f2f7ff]"
        }`}
      >
        {children}
      </span>
      <span className="text-[10px] font-medium text-[#f2f7ff]/85">{label}</span>
    </button>
  );
}

function StatsIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="square"
      aria-hidden
    >
      <path d="M5 19V10M12 19V5M19 19v-7" />
    </svg>
  );
}

export function HomeFloor() {
  const search = useSearchParams();
  const scroller = useRef<HTMLDivElement>(null);
  const [feed, setFeed] = useState<FeedItem[]>(() => interleavedFeed());
  const [slide, setSlide] = useState(0);
  const [music, setMusic] = useState(false);
  const [guide, setGuide] = useState(false);
  const [statsOpen, setStatsOpen] = useState(false);

  useEffect(() => {
    setMusic(gymAudio.isOn());
    const want = search.get("lift") as LiftId | null;
    if (!want) return;
    const i = interleavedFeed().findIndex((ex) => ex.lift === want);
    if (i < 0) return;
    setFeed(interleavedFeed());
    setSlide(i);
    requestAnimationFrame(() => {
      scroller.current?.scrollTo({ top: i * (scroller.current.clientHeight || 0) });
    });
  }, [search]);

  const onScroll = () => {
    const el = scroller.current;
    if (!el) return;
    const i = Math.round(el.scrollTop / Math.max(1, el.clientHeight));
    setSlide(Math.max(0, Math.min(feed.length - 1, i)));
  };

  const current = feed[slide] ?? feed[0];

  const shuffle = () => {
    const cur = current;
    let next = shuffleFeed(interleavedFeed());
    if (next[0]?.id === cur?.id && next[0]?.lift === cur?.lift) {
      next = [...next.slice(1), next[0]];
    }
    setFeed(next);
    setSlide(0);
    scroller.current?.scrollTo({ top: 0 });
  };

  return (
    <div className="relative h-[var(--gym-h)] max-h-[var(--gym-h)] w-full overflow-hidden bg-[#04080f]">
      <div ref={scroller} className="snap-feed h-full w-full" onScroll={onScroll}>
        {feed.map((ex, i) => (
          <section
            key={`${ex.lift}-${ex.id}`}
            data-feed-slide
            data-lift={ex.lift}
            className="snap-slide relative h-[var(--gym-h)] w-full snap-start snap-always"
          >
            <LiftArt
              lift={ex.lift}
              className="absolute inset-0 h-full w-full"
              lazy={Math.abs(i - slide) > 2}
            />
            <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(4,8,15,0.72)_0%,rgba(4,8,15,0.12)_28%,rgba(4,8,15,0.2)_58%,rgba(4,8,15,0.92)_100%)]" />

            <div className="absolute left-4 top-[max(0.7rem,env(safe-area-inset-top))] z-10">
              <p className="text-[13px] font-semibold tracking-wide text-[#f2f7ff]/90">
                Thinking Gym
              </p>
            </div>
            <div className="absolute right-4 top-[max(0.75rem,env(safe-area-inset-top))] z-10">
              <p className="font-mono text-[12px] text-[#f2f7ff]/75">
                {i + 1} / {FEED_COUNT}
              </p>
            </div>

            {Math.abs(i - slide) <= 1 && (
              <div className="absolute right-3 bottom-[168px] z-10 flex flex-col items-center gap-3.5">
                <RailBtn
                  label="Music"
                  active={music}
                  onClick={async () => setMusic(await gymAudio.toggleMusic())}
                >
                  ♫
                </RailBtn>
                <RailBtn label="Shuffle" onClick={shuffle}>
                  ↻
                </RailBtn>
                <RailBtn label="Stats" onClick={() => setStatsOpen(true)}>
                  <StatsIcon />
                </RailBtn>
                <RailBtn label="Guide" onClick={() => setGuide(true)}>
                  ?
                </RailBtn>
              </div>
            )}

            <div className="absolute inset-x-0 bottom-0 z-10 px-4 pb-[max(0.85rem,env(safe-area-inset-bottom))] pt-16">
              <p className="inline-flex items-center gap-2 rounded-none border border-[#5aaeff]/40 bg-accent/15 px-2.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-accent-ice">
                <LiftIcon lift={ex.lift} className="h-4 w-4" />
                {LIFT_BADGE[ex.lift]}
              </p>
              <h1 className="mt-2 max-w-[17.5rem] text-[30px] font-bold leading-[1.05] tracking-tight text-[#f2f7ff]">
                {ex.title}
              </h1>
              <p className="mt-1.5 max-w-[16rem] text-[16px] leading-snug text-[#d7e6f8]">
                {ex.hook}
              </p>
              <Link
                href={withBasePath(`/lift/${ex.lift}/${ex.id}`)}
                className="btn-primary mt-4 flex h-14 w-full items-center justify-center rounded-none text-lg"
              >
                Start
              </Link>
            </div>
          </section>
        ))}
      </div>

      {guide && current && (
        <GuideSheet lift={current.lift} example={current.example} onClose={() => setGuide(false)} />
      )}
      {statsOpen && <ThinkingAnalytics onClose={() => setStatsOpen(false)} />}
    </div>
  );
}
