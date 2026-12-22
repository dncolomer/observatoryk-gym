import { withBasePath } from "@/lib/paths";
import { LIFT_ART, type LiftId } from "@/lib/types";

export function LiftArt({
  lift,
  className = "",
}: {
  lift: LiftId;
  className?: string;
}) {
  return (
    <img
      src={withBasePath(LIFT_ART[lift])}
      alt=""
      draggable={false}
      className={`pointer-events-none select-none object-cover ${className}`}
    />
  );
}
