/* eslint-disable @next/next/no-img-element */
import { withBasePath } from "@/lib/paths";
import { LIFT_ART, type LiftId } from "@/lib/types";

export function LiftArt({
  lift,
  src,
  className = "",
  lazy = false,
}: {
  lift?: LiftId;
  src?: string;
  className?: string;
  lazy?: boolean;
}) {
  const path = src ?? (lift ? LIFT_ART[lift] : LIFT_ART.systems);
  return (
    <img
      src={withBasePath(path)}
      alt=""
      draggable={false}
      loading={lazy ? "lazy" : "eager"}
      className={`pointer-events-none select-none object-cover ${className}`}
    />
  );
}
