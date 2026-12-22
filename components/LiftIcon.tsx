import type { LiftId } from "@/lib/types";

export function LiftIcon({
  lift,
  className = "h-4 w-4",
}: {
  lift: LiftId;
  className?: string;
}) {
  const common = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.75,
    strokeLinecap: "square" as const,
    strokeLinejoin: "miter" as const,
    className,
    "aria-hidden": true,
  };
  if (lift === "systems") {
    return (
      <svg {...common}>
        <circle cx="5" cy="12" r="2.2" />
        <circle cx="12" cy="6" r="2.2" />
        <circle cx="19" cy="12" r="2.2" />
        <circle cx="12" cy="18" r="2.2" />
        <path d="M7 12h3M14 7.6l3 3.2M14 16.4l3-3.2M12 8.2v7.6" />
      </svg>
    );
  }
  if (lift === "decomposition") {
    return (
      <svg {...common}>
        <rect x="3" y="3" width="18" height="18" />
        <path d="M12 3v18M3 12h18" />
        <path d="M3 3l4 4M21 3l-4 4M3 21l4-4M21 21l-4-4" />
      </svg>
    );
  }
  if (lift === "rebuild") {
    return (
      <svg {...common}>
        <path d="M12 3l8 5v8l-8 5-8-5V8z" />
        <path d="M12 8v13M4.5 8.5L12 13l7.5-4.5" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <path d="M4 14h6l2-8 3 12 2-6h3" />
      <path d="M3 19h18" />
      <path d="M7 19v1.5M12 19v1.5M17 19v1.5" />
    </svg>
  );
}

export const LIFT_BADGE: Record<LiftId, string> = {
  systems: "Systems Tracing",
  decomposition: "Decomposition",
  rebuild: "First-Principles",
  fermi: "Fermi Estimation",
};
