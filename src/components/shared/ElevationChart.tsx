import { useId } from "react";
import { cn } from "@/lib/utils";

/** [position along the route 0–1, elevation in metres] */
export type ElevationProfile = [number, number][];

type ChartProps = {
  profile: ElevationProfile;
  /** Elevation range drawn, in metres (bottom, top). */
  range: [number, number];
  /** 0–1: draws the orange replay position line and dot. */
  marker?: number;
  className?: string;
};

/** Elevation area chart (decorative; describe the ride in surrounding text). */
export function ElevationChart({ profile, range: [min, max], marker, className }: ChartProps) {
  const id = useId();
  const W = 400;
  const H = 100;
  const pts = profile.map(([t, m]) => [t * W, H - ((m - min) / (max - min)) * H] as const);
  const line = pts.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join(" ");
  const markerY =
    marker === undefined
      ? 0
      : pts[
          Math.max(
            0,
            pts.findIndex(([x]) => x >= marker * W),
          )
        ][1] / H;

  return (
    <div className={cn("relative", className)} aria-hidden>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        preserveAspectRatio="none"
        className="size-full overflow-visible"
      >
        <defs>
          <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3b8eea" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#9cc8f5" stopOpacity="0.55" />
          </linearGradient>
        </defs>
        <path d={`${line} L${W} ${H} L0 ${H} Z`} fill={`url(#${id})`} />
        <path
          d={line}
          fill="none"
          stroke="#1f6fd1"
          strokeWidth="1.6"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      {marker !== undefined && (
        <>
          <span
            className="bg-primary absolute -top-3 bottom-0 w-0.5 -translate-x-1/2"
            style={{ left: `${marker * 100}%` }}
          />
          <span
            className="bg-primary absolute size-3 -translate-x-1/2 -translate-y-1/2 rounded-full ring-2 ring-white"
            style={{ left: `${marker * 100}%`, top: `${markerY * 100}%` }}
          />
        </>
      )}
    </div>
  );
}

/** Elevation chart with metre labels down the left. */
export function ElevationWithAxis({
  ticks,
  small = false,
  chartClassName,
  ...chart
}: Omit<ChartProps, "className"> & { ticks: number[]; small?: boolean; chartClassName?: string }) {
  return (
    <div className={cn("grid grid-cols-[auto_1fr] gap-x-2", small ? "text-[8px]" : "text-sm")}>
      <ul className="text-ink flex flex-col justify-between">
        {ticks.map((m) => (
          <li key={m}>{m.toLocaleString("en-IN")} m</li>
        ))}
      </ul>
      <ElevationChart
        {...chart}
        className={cn("w-full", small ? "h-14" : "h-[76px]", chartClassName)}
      />
    </div>
  );
}
