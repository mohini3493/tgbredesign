import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ChartNoAxesColumnIncreasing,
  Clock,
  EllipsisVertical,
  Gauge,
  MapPin,
  Mountain,
  Play,
  Route,
  UsersRound,
  type LucideIcon,
} from "lucide-react";
import type { ReactNode, SVGProps } from "react";
import { Container } from "@/components/layout/Container";
import { ElevationWithAxis as SharedElevationWithAxis } from "@/components/shared/ElevationChart";
import { FeatureEyebrow, featureHeadline } from "@/components/shared/FeatureEyebrow";
import { SmartImage } from "@/components/shared/SmartImage";
import { StoreBadges } from "@/components/shared/StoreBadges";
import { AppPromptZone } from "@/features/home/components/AppPrompt";
import { PhoneFrame } from "@/features/partnership/components/PhoneMockups";
import { cn } from "@/lib/utils";
import { elevationProfile, rideAnalyticsImages, sampleRide } from "../ride-analytics-page";

/* ---------- Shared bits ---------- */

/** Orange "View sample ride →" style link. */
function OrangeLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <AppPromptZone className="mt-6 inline-flex">
      <Link
        href={href}
        className="group font-display text-primary hover:text-primary-hover inline-flex items-center gap-1.5 text-[28px] font-bold"
      >
        {children}
        <ArrowRight
          className="size-7 transition-transform group-hover:translate-x-0.5"
          aria-hidden
        />
      </Link>
    </AppPromptZone>
  );
}

/** Angle mark for "Lean analysis" (no lucide equivalent). */
function AngleIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      {...props}
    >
      <path d="M3 20h18M3 20 14 5" />
      <path d="M9.5 20a7 7 0 0 0-1.7-4.6" />
    </svg>
  );
}

const ELEVATION_TICKS = [1800, 1400, 1000, 600];

function ElevationWithAxis({ marker, small = false }: { marker?: number; small?: boolean }) {
  return (
    <SharedElevationWithAxis
      profile={elevationProfile}
      range={[500, 1950]}
      ticks={ELEVATION_TICKS}
      marker={marker}
      small={small}
    />
  );
}

/* ---------- Hero ---------- */

function RideSummaryScreen() {
  const stats = [
    [`${sampleRide.distanceKm}`, "km", "Distance"],
    [`${sampleRide.rideTimeH}`, "h", "Ride time"],
    [`${sampleRide.avgSpeedKmh}`, "km/h", "Avg speed"],
  ];
  return (
    <div className="px-3 pt-1.5">
      <div className="text-ink flex items-center gap-2.5 py-1">
        <ArrowLeft className="size-4" />
        <span className="font-display text-[17px] font-bold">Ride Summary</span>
        <EllipsisVertical className="ml-auto size-4" />
      </div>
      <div className="relative mt-1 aspect-[198/131] overflow-hidden rounded-[8px]">
        <SmartImage
          src={rideAnalyticsImages.phoneMap}
          alt=""
          fill
          sizes="280px"
          className="object-cover"
        />
      </div>
      <dl className="mt-2.5 grid grid-cols-3 divide-x divide-[#e2e6eb] text-center">
        {stats.map(([v, unit, label]) => (
          <div key={label} className="flex flex-col-reverse">
            <dt className="text-[8px] text-[#4a5260]">{label}</dt>
            <dd className="font-display text-ink text-[17px] font-bold">
              {v} <span className="text-[12px]">{unit}</span>
            </dd>
          </div>
        ))}
      </dl>
      <p className="text-ink mt-3 flex items-center gap-1 border-t border-[#e2e6eb] pt-2 text-[10px] font-bold">
        <Mountain className="size-3.5" /> Elevation
        <span className="ml-auto flex items-center">
          <ArrowUp className="size-3" /> {sampleRide.maxElevationM.toLocaleString("en-IN")} m
        </span>
      </p>
      <div className="mt-1.5">
        <ElevationWithAxis small />
      </div>
    </div>
  );
}

export function RideAnalyticsHero() {
  return (
    <section
      aria-labelledby="ride-analytics-title"
      className="relative isolate overflow-hidden bg-[#141c1d]"
    >
      {/* Rider on the misty hill road, between the copy and the phone */}
      <div className="absolute inset-0 -z-20 md:inset-y-0 md:left-[33%] md:w-[44%] md:[mask-image:linear-gradient(90deg,transparent,#000_22%,#000_85%,transparent)]">
        <SmartImage
          src={rideAnalyticsImages.hero}
          alt=""
          fill
          priority
          sizes="(min-width: 768px) 44vw, 100vw"
          className="object-cover object-[50%_55%]"
        />
      </div>
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_55%_0%,rgba(255,160,70,0.35),transparent_45%),linear-gradient(90deg,rgba(15,26,34,0.9)_0%,rgba(15,26,34,0.55)_34%,rgba(15,26,34,0)_46%)] max-md:bg-[#0f1a22]/75" />

      <Container className="grid items-center gap-10 py-10 md:min-h-[580px] md:grid-cols-[minmax(0,1fr)_300px]">
        <div>
          <nav aria-label="Breadcrumb">
            <ol className="font-display flex items-center gap-1.5 text-lg font-semibold text-white uppercase">
              <li>
                <Link href="/" className="hover:text-primary transition-colors">
                  Home
                </Link>
              </li>
              <li aria-hidden>&gt;</li>
              <li>
                <Link href="/app" className="hover:text-primary transition-colors">
                  App
                </Link>
              </li>
              <li aria-hidden>&gt;</li>
              <li aria-current="page">Ride Analytics</li>
            </ol>
          </nav>
          <FeatureEyebrow
            icon={ChartNoAxesColumnIncreasing}
            className="mt-4 text-white [&>span:last-child]:text-[#4fb3f0]"
          >
            Motorcycle ride analytics
          </FeatureEyebrow>
          <h1
            id="ride-analytics-title"
            className="font-display mt-3 text-6xl leading-[0.92] font-extrabold text-white uppercase md:text-7xl lg:text-[64px]"
          >
            Look back at
            <br />
            <span className="text-primary">every turn.</span>
          </h1>
          <p className="mt-5 max-w-[340px] text-xl leading-snug text-white/95">
            Review your route, pace and lean angles after the ride.
          </p>
          <StoreBadges className="mt-7" />
        </div>

        <PhoneFrame className="mx-auto w-[280px] max-w-full rounded-[40px] p-[7px] ring-2 ring-white/40 md:mr-0">
          <RideSummaryScreen />
        </PhoneFrame>
      </Container>
    </section>
  );
}

/* ---------- Ride summary ---------- */

export function RideAnalyticsSummary() {
  const stats: { icon: LucideIcon; value: string; label: string }[] = [
    { icon: MapPin, value: `${sampleRide.distanceKm} km`, label: "Distance" },
    { icon: Clock, value: `${sampleRide.rideTimeH} h`, label: "Ride time" },
    { icon: Gauge, value: `${sampleRide.avgSpeedKmh} km/h`, label: "Avg speed" },
  ];
  return (
    <section aria-labelledby="summary-title" className="bg-white py-6">
      <Container className="grid items-center gap-8 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1fr)]">
        <div>
          <FeatureEyebrow icon={ChartNoAxesColumnIncreasing}>Ride summary</FeatureEyebrow>
          <h2 id="summary-title" className={cn(featureHeadline, "mt-5")}>
            How did the ride go?
          </h2>
          <p className="text-ink mt-4 max-w-[330px] text-lg leading-snug">
            See distance, ride time and average speed together.
          </p>
          <OrangeLink href="/download">View sample ride</OrangeLink>
        </div>

        <article className="border-border rounded-[12px] border bg-white p-2 shadow-[0_6px_20px_rgba(17,20,24,0.05)]">
          <div className="relative aspect-[464/121] overflow-hidden rounded-[8px]">
            <SmartImage
              src={rideAnalyticsImages.westernGhats}
              alt="Winding road through the Western Ghats"
              fill
              sizes="(min-width: 1024px) 55vw, 100vw"
              className="object-cover"
            />
          </div>
          <h3 className="font-display text-ink mt-2 px-2 text-[28px] font-bold">
            {sampleRide.name}
          </h3>
          <dl className="grid grid-cols-3 divide-x divide-[#dfe4ea] px-2 pb-2">
            {stats.map(({ icon: Icon, value, label }) => (
              <div
                key={label}
                className="flex flex-col items-center gap-1 px-1.5 text-center sm:flex-row sm:gap-3 sm:px-3 sm:text-left sm:first:pl-0"
              >
                <Icon
                  className="text-ink size-6 shrink-0 sm:size-7"
                  strokeWidth={1.8}
                  aria-hidden
                />
                <div className="flex flex-col-reverse">
                  <dt className="text-ink text-sm sm:text-[15px]">{label}</dt>
                  <dd className="font-display text-ink text-[22px] leading-tight font-bold whitespace-nowrap sm:text-[26px]">
                    {value}
                  </dd>
                </div>
              </div>
            ))}
          </dl>
        </article>
      </Container>
    </section>
  );
}

/* ---------- Lean analysis ---------- */

export function RideAnalyticsLean() {
  return (
    <section aria-labelledby="lean-title" className="bg-[#0c1a31]">
      <Container className="grid items-center gap-8 md:grid-cols-[minmax(0,1.05fr)_minmax(0,0.85fr)]">
        <div className="relative order-2 aspect-[514/312] md:order-1">
          <SmartImage
            src={rideAnalyticsImages.lean}
            alt={`Lean angle gauge: maximum ${sampleRide.leanLeft}° left and ${sampleRide.leanRight}° right`}
            fill
            sizes="(min-width: 768px) 55vw, 100vw"
            className="[mask-image:linear-gradient(90deg,transparent,#000_6%,#000_94%,transparent)] object-cover"
          />
        </div>
        <div className="order-1 pt-8 md:order-2 md:py-0">
          <FeatureEyebrow
            icon={AngleIcon}
            className="text-white [&>span:last-child]:text-[#4fb3f0]"
          >
            Lean analysis
          </FeatureEyebrow>
          <h2 id="lean-title" className={cn(featureHeadline, "mt-4 text-white")}>
            What happened
            <br />
            in the bends?
          </h2>
          <p className="mt-3 max-w-[400px] text-xl leading-snug text-white/95">
            Review your maximum lean on each side and the lean count for this ride.
          </p>
          <p className="mt-5 inline-flex items-center gap-8 rounded-[8px] border-2 border-white py-1 pr-1 pl-5">
            <span className="font-display text-2xl font-semibold text-white">Lean count</span>
            <span className="bg-primary font-display rounded-[6px] px-5 text-[32px] leading-tight font-bold text-white">
              {sampleRide.leanCount}
            </span>
          </p>
        </div>
      </Container>
    </section>
  );
}

/* ---------- Route replay ---------- */

export function RideAnalyticsReplay() {
  const { elapsed, total, progress } = sampleRide.replay;
  return (
    <section aria-labelledby="replay-title" className="bg-white py-6">
      <Container className="grid items-center gap-8 lg:grid-cols-[minmax(0,0.65fr)_minmax(0,1fr)]">
        <div>
          <FeatureEyebrow icon={Route}>Route replay</FeatureEyebrow>
          <h2 id="replay-title" className={cn(featureHeadline, "mt-5")}>
            Where did the
            <br />
            climb begin?
          </h2>
          <p className="text-ink mt-4 max-w-[300px] text-lg leading-snug">
            Replay the route alongside its elevation profile.
          </p>
          <OrangeLink href="/download">Play ride replay</OrangeLink>
        </div>

        <figure className="border-border rounded-[12px] border bg-white p-2">
          <div className="relative aspect-[524/131] overflow-hidden rounded-[8px]">
            <SmartImage
              src={rideAnalyticsImages.routeMap}
              alt={`Route map of the ${sampleRide.name}`}
              fill
              sizes="(min-width: 1024px) 60vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="mt-3 px-2">
            <ElevationWithAxis marker={0.47} />
            <p className="text-ink mt-1 flex justify-between pl-[70px] text-sm">
              <span>0 km</span>
              <span>{sampleRide.distanceKm / 2} km</span>
              <span>{sampleRide.distanceKm} km</span>
            </p>
          </div>
          {/* Illustrative replay controls */}
          <div className="mt-3 flex items-center gap-5 px-2 pb-2" aria-hidden>
            <span className="bg-primary grid h-8 w-11 place-items-center rounded-[4px] text-white">
              <Play className="size-4 fill-current" />
            </span>
            <span className="text-ink text-sm font-semibold">
              {elapsed} / {total}
            </span>
            <span className="relative h-1.5 flex-1 rounded-full bg-[#d5dbe2]">
              <span
                className="bg-primary absolute inset-y-0 left-0 rounded-full"
                style={{ width: `${progress * 100}%` }}
              />
              <span
                className="border-primary absolute top-1/2 size-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] bg-white"
                style={{ left: `${progress * 100}%` }}
              />
            </span>
          </div>
          <figcaption className="sr-only">
            Elevation profile of the {sampleRide.name}, peaking at {sampleRide.maxElevationM} m.
          </figcaption>
        </figure>
      </Container>
    </section>
  );
}

/* ---------- Ride tracker strip ---------- */

export function RideAnalyticsTrackerStrip() {
  return (
    <div className="bg-white py-1">
      <Container>
        <aside className="bg-secondary-tint flex flex-col gap-3 rounded-[8px] px-5 py-3.5 sm:flex-row sm:items-center">
          <p className="flex items-center gap-3.5">
            <UsersRound className="text-secondary size-9 shrink-0" strokeWidth={1.6} aria-hidden />
            <span className="bg-ink h-7 w-px opacity-40" aria-hidden />
            <span className="font-display text-secondary text-2xl font-bold md:text-[28px]">
              Ready to record your next ride?
            </span>
          </p>
          <Link
            href="/ride-tracker"
            className="group font-display text-primary hover:text-primary-hover inline-flex items-center gap-1.5 text-2xl font-bold sm:ml-auto md:text-[26px]"
          >
            Explore Ride Tracker
            <ArrowRight
              className="size-6 transition-transform group-hover:translate-x-0.5"
              aria-hidden
            />
          </Link>
        </aside>
      </Container>
    </div>
  );
}
