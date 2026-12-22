import { withBasePath } from "@/lib/paths";
import { LIFT_ART, type LiftId } from "@/lib/types";

export function LiftArt({
  lift,
  className = "",
  lazy = false,
}: {
  lift: LiftId;
  className?: string;
  lazy?: boolean;
}) {
  return (
    <img
      src={withBasePath(LIFT_ART[lift])}
      alt=""
      draggable={false}
      loading={lazy ? "lazy" : "eager"}
      className={`pointer-events-none select-none object-cover ${className}`}
    />
  );
}
