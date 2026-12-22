"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { AuthGate } from "@/components/AuthGate";
import { GuideSheet } from "@/components/GuideSheet";
import { LiftArt } from "@/components/LiftArt";
import { LiftIcon, LIFT_BADGE } from "@/components/LiftIcon";
import { PreStartChoice } from "@/components/PreStartChoice";
import { ThinkingAnalytics } from "@/components/ThinkingAnalytics";
import { useGym } from "@/components/GymProvider";
import { gymAudio } from "@/lib/audio";
import { interleavedFeed, type FeedItem } from "@/lib/catalog";
import { guestCanStart } from "@/lib/guest";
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
  const router = useRouter();
  const { user } = useGym();
  const scroller = useRef<HTMLDivElement>(null);
  const [feed] = useState<FeedItem[]>(() => interleavedFeed());
  const [slide, setSlide] = useState(0);
  const [music, setMusic] = useState(false);
  const [guide, setGuide] = useState(false);
  const [statsOpen, setStatsOpen] = useState(false);
  const [authReason, setAuthReason] = useState<"stats" | "cap" | null>(null);
  const [pending, setPending] = useState<FeedItem | null>(null);

  useEffect(() => {
    const t = window.setTimeout(() => {
      setMusic(gymAudio.isOn());
      if (search.get("stats") === "1") {
        if (user) setStatsOpen(true);
        else setAuthReason("stats");
      }
      const want = search.get("lift") as LiftId | null;
      if (!want) return;
      const i = interleavedFeed().findIndex((ex) => ex.lift === want);
      if (i < 0) return;
      setSlide(i);
      scroller.current?.scrollTo({ top: i * (scroller.current.clientHeight || 0) });
    }, 0);
    return () => window.clearTimeout(t);
  }, [search, user]);

  const onScroll = () => {
    const el = scroller.current;
    if (!el) return;
    const i = Math.round(el.scrollTop / Math.max(1, el.clientHeight));
    setSlide(Math.max(0, Math.min(feed.length - 1, i)));
  };

  const begin = (ex: FeedItem) => {
    if (!user && !guestCanStart()) {
      setAuthReason("cap");
      return;
    }
    setPending(ex);
  };

  const go = (ex: FeedItem, voice: boolean) => {
    router.push(withBasePath(`/lift/${ex.lift}/${ex.id}?voice=${voice ? "1" : "0"}`));
  };

  const requestMic = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      stream.getTracks().forEach((t) => t.stop());
      return true;
    } catch {
      return false;
    }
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
              src={ex.scene}
              className="absolute inset-0 h-full w-full"
              lazy={Math.abs(i - slide) > 2}
            />
            <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(4,8,15,0.55)_0%,rgba(4,8,15,0.08)_24%,rgba(4,8,15,0.28)_52%,rgba(4,8,15,0.96)_100%)]" />

            <div className="absolute left-4 top-[max(0.7rem,env(safe-area-inset-top))] z-10">
              <p className="text-[13px] font-semibold tracking-wide text-[#f2f7ff]/90">
                Thinking Gym
              </p>
            </div>

            {Math.abs(i - slide) <= 1 && (
              <div className="absolute right-3 bottom-[200px] z-10 flex flex-col items-center gap-3.5">
                <RailBtn
                  label="Music"
                  active={music}
                  onClick={async () => setMusic(await gymAudio.toggleMusic())}
                >
                  ♫
                </RailBtn>
                <RailBtn
                  label="Stats"
                  onClick={() => {
                    if (user) setStatsOpen(true);
                    else setAuthReason("stats");
                  }}
                >
                  <StatsIcon />
                </RailBtn>
                <RailBtn label="Guide" onClick={() => setGuide(true)}>
                  ?
                </RailBtn>
              </div>
            )}

            <div className="absolute inset-x-0 bottom-0 z-10 px-4 pb-[max(0.85rem,env(safe-area-inset-bottom))] pt-24">
              <p className="inline-flex items-center gap-2 rounded-none border border-[#5aaeff]/40 bg-accent/15 px-2.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-accent-ice">
                <LiftIcon lift={ex.lift} className="h-4 w-4" />
                {LIFT_BADGE[ex.lift]}
              </p>
              <h1 className="mt-2 max-w-[18rem] text-[28px] font-bold leading-[1.08] tracking-tight text-[#f2f7ff]">
                {ex.title}
              </h1>
              <p className="mt-2 max-w-[20rem] text-[16px] leading-snug text-[#e4eef8]">
                {ex.hook}
              </p>
              <button
                type="button"
                onClick={() => begin(ex)}
                className="btn-primary mt-4 flex h-14 w-full items-center justify-center rounded-none text-lg"
              >
                Start
              </button>
            </div>
          </section>
        ))}
      </div>

      {guide && <GuideSheet onClose={() => setGuide(false)} />}
      {statsOpen && user && <ThinkingAnalytics onClose={() => setStatsOpen(false)} />}
      {authReason && (
        <AuthGate
          reason={authReason}
          onAuthed={() => {
            if (authReason === "stats") setStatsOpen(true);
          }}
          onClose={() => setAuthReason(null)}
        />
      )}
      {pending && (
        <PreStartChoice
          onClose={() => setPending(null)}
          onSilent={() => go(pending, false)}
          onVoice={async () => {
            const ok = await requestMic();
            if (ok) go(pending, true);
            return ok;
          }}
        />
      )}
    </div>
  );
}
