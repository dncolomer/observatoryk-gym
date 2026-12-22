import type { LiftId } from "@/lib/types";

export function LiftGlyph({
  lift,
  className = "h-6 w-6",
}: {
  lift: LiftId;
  className?: string;
}) {
  switch (lift) {
    case "systems":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.65"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <circle cx="4.5" cy="14" r="2.25" />
          <circle cx="12" cy="14" r="2.25" stroke="#5aaeff" />
          <rect x="17.25" y="11.75" width="4.5" height="4.5" rx="1.15" />
          <line x1="6.75" y1="14" x2="9.75" y2="14" />
          <line x1="14.25" y1="14" x2="17.25" y2="14" />
          <path d="M19.5 9.5V6.5H4.5V9.5" stroke="#5aaeff" />
          <polyline points="3 8 4.5 9.5 6 8" stroke="#5aaeff" />
        </svg>
      );
    case "decomposition":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.65"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <rect x="3.5" y="5" width="7" height="7" rx="1.4" />
          <rect x="13.5" y="3.25" width="7" height="7" rx="1.4" stroke="#5aaeff" />
          <rect x="3.5" y="14" width="7" height="7" rx="1.4" />
          <rect x="13.5" y="14" width="7" height="7" rx="1.4" />
        </svg>
      );
    case "rebuild":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.65"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <line x1="3.5" y1="19.5" x2="20.5" y2="19.5" />
          <path d="M5.5 19.5L12 4.75L18.5 19.5" />
          <line x1="12" y1="4.75" x2="12" y2="19.5" stroke="#5aaeff" strokeDasharray="2 2.4" />
          <line x1="8.3" y1="13.5" x2="15.7" y2="13.5" />
        </svg>
      );
    case "fermi":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.65"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <line x1="3.5" y1="15.5" x2="20.5" y2="15.5" />
          <line x1="4.5" y1="11.75" x2="4.5" y2="15.5" />
          <line x1="8" y1="13.25" x2="8" y2="15.5" />
          <line x1="12" y1="10.25" x2="12" y2="15.5" />
          <line x1="16" y1="13.25" x2="16" y2="15.5" />
          <line x1="19.5" y1="11.75" x2="19.5" y2="15.5" />
          <path d="M12 4.75L14.25 7.25L12 9.75L9.75 7.25Z" stroke="#5aaeff" />
          <line x1="8" y1="19" x2="16" y2="19" stroke="#5aaeff" />
        </svg>
      );
  }
}

export function LiftBadge({
  lift,
  size = "md",
}: {
  lift: LiftId;
  size?: "sm" | "md" | "lg";
}) {
  const box =
    size === "lg"
      ? "h-12 w-12 rounded-xl"
      : size === "sm"
        ? "h-9 w-9 rounded-lg"
        : "h-10 w-10 rounded-lg";
  const glyph =
    size === "lg" ? "h-6 w-6" : size === "sm" ? "h-5 w-5" : "h-[22px] w-[22px]";

  return (
    <div
      className={`grid shrink-0 place-items-center border border-[rgba(157,217,255,0.18)] bg-surface text-ice ${box}`}
    >
      <LiftGlyph lift={lift} className={glyph} />
    </div>
  );
}
