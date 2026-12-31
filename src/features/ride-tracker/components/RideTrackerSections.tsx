import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ChartNoAxesColumnIncreasing,
  EllipsisVertical,
  Gauge,
  History,
  MapPinned,
  Play,
  Route,
  Timer,
} from "lucide-react";
import { Container } from "@/components/layout/Container";
import { ElevationWithAxis } from "@/components/shared/ElevationChart";
import { FeatureEyebrow, featureHeadline } from "@/components/shared/FeatureEyebrow";
import { SmartImage } from "@/components/shared/SmartImage";
import { StoreBadges } from "@/components/shared/StoreBadges";
import { AppPromptZone } from "@/features/home/components/AppPrompt";
import { PhoneFrame } from "@/features/partnership/components/PhoneMockups";
import { cn } from "@/lib/utils";
import {
  lean,
  liveRide,
  pastRides,
  replayProfile,
  replayRide,
  rideTrackerImages,
} from "../ride-tracker-page";
import { MyRidesCard } from "./MyRidesCard";

const onDark = "text-white [&>span:last-child]:text-[#4fb3f0]";

/* ---------- Hero ---------- */

function MyRidesScreen() {
  return (
    <div className="absolute inset-x-0 top-[18px] bottom-0 flex flex-col bg-[#0b0c0e]">
      <div className="flex items-center gap-2.5 px-3.5 py-2 text-white">
        <ArrowLeft className="size-4" />
        <span className="font-display text-[17px] font-bold">My Rides</span>
        <EllipsisVertical className="ml-auto size-4" />
      </div>
      <div className="relative flex-1">
        <SmartImage
          src={rideTrackerImages.phoneMap}
          alt=""
          fill
          sizes="280px"
          className="object-cover"
        />
      </div>
      <dl className="grid grid-cols-2 divide-x divide-white/25 px-2 py-3 text-white">
        {[
          { icon: Gauge, value: `${liveRide.speedKmh}`, unit: "km/h", label: "Speed" },
          { icon: Timer, value: liveRide.time, unit: "", label: "Time" },
        ].map(({ icon: Icon, value, unit, label }) => (
          <div key={label} className="flex items-center justify-center gap-2">
            <Icon className="size-5" strokeWidth={1.8} />
            <div className="flex flex-col-reverse">
              <dt className="text-[7px] tracking-wider uppercase">{label}</dt>
              <dd className="font-display text-[16px] leading-none font-bold">
                {value} <span className="text-[11px] font-semibold">{unit}</span>
              </dd>
            </div>
          </div>
        ))}
      </dl>
    </div>
  );
}

export function RideTrackerHero() {
  return (
    <section
      aria-labelledby="ride-tracker-title"
      className="relative isolate overflow-hidden bg-[#1a1714]"
    >
      {/* Rider heading into the sunset, between the copy and the phone */}
      <div className="absolute inset-0 -z-20 md:inset-y-0 md:left-[33%] md:w-[44%] md:[mask-image:linear-gradient(90deg,transparent,#000_22%,#000_85%,transparent)]">
        <SmartImage
          src={rideTrackerImages.hero}
          alt=""
          fill
          priority
          sizes="(min-width: 768px) 44vw, 100vw"
          className="object-cover object-[50%_60%]"
        />
      </div>
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_55%_0%,rgba(255,160,70,0.4),transparent_45%),linear-gradient(90deg,rgba(20,18,16,0.9)_0%,rgba(20,18,16,0.55)_34%,rgba(20,18,16,0)_46%)] max-md:bg-[#141210]/75" />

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
              <li aria-current="page">Ride Tracker</li>
            </ol>
          </nav>
          <FeatureEyebrow icon={Route} className={cn("mt-4", onDark)}>
            Motorcycle ride tracker
          </FeatureEyebrow>
          <h1
            id="ride-tracker-title"
            className="font-display mt-3 text-6xl leading-[0.92] font-extrabold text-white uppercase md:text-7xl lg:text-[64px]"
          >
            Track your ride.
            <br />
            <span className="text-primary">Relive every turn.</span>
          </h1>
          <p className="mt-5 max-w-[380px] text-xl leading-snug text-white/95">
            Record your route, distance and ride time with The Good Biker.
          </p>
          <StoreBadges className="mt-7" />
        </div>

        <PhoneFrame
          dark
          className="mx-auto w-[280px] max-w-full rounded-[40px] p-[7px] ring-2 ring-white/40 md:mr-0"
        >
          <MyRidesScreen />
        </PhoneFrame>
      </Container>
    </section>
  );
}

/* ---------- Route replay ---------- */

export function RideTrackerReplay() {
  const { name, distanceKm, time, total, progress } = replayRide;
  return (
    <section aria-labelledby="replay-title" className="bg-white py-7">
      <Container className="grid items-center gap-8 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1fr)]">
        <div>
          <FeatureEyebrow icon={MapPinned}>Route replay</FeatureEyebrow>
          <h2 id="replay-title" className={cn(featureHeadline, "mt-5")}>
            Where did the
            <br />
            road take you?
          </h2>
          <p className="text-ink mt-4 max-w-[310px] text-lg leading-snug">
            Replay your route and see how the elevation changed along the way.
          </p>
          <AppPromptZone className="mt-6 inline-flex">
            <Link
              href="/download"
              className="group font-display text-primary hover:text-primary-hover inline-flex items-center gap-1.5 text-[28px] font-bold"
            >
              Watch route replay
              <ArrowRight
                className="size-7 transition-transform group-hover:translate-x-0.5"
                aria-hidden
              />
            </Link>
          </AppPromptZone>
        </div>

        <figure className="border-border overflow-hidden rounded-[12px] border bg-white">
          <div className="relative aspect-[490/163]">
            <SmartImage
              src={rideTrackerImages.replayMap}
              alt={`Route map of the ${name}`}
              fill
              sizes="(min-width: 1024px) 58vw, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-x-0 top-0 flex items-center gap-2 bg-[linear-gradient(180deg,rgba(11,16,20,0.55),rgba(11,16,20,0))] px-3 pt-2.5 pb-6">
              <span
                className="grid size-8 shrink-0 place-items-center rounded-full bg-[#0b1a33] text-white sm:size-9"
                aria-hidden
              >
                <ArrowLeft className="size-4 sm:size-5" />
              </span>
              <span className="font-display text-lg font-semibold whitespace-nowrap text-white drop-shadow sm:text-2xl">
                {name}
              </span>
              <span className="font-display text-ink ml-auto flex items-center gap-2 rounded-[8px] bg-white px-2 py-1 text-base font-bold whitespace-nowrap sm:gap-3 sm:px-3 sm:text-xl">
                <span className="flex items-center gap-1.5">
                  <Route className="size-4 sm:size-5" aria-hidden /> {distanceKm} km
                </span>
                <span className="h-5 w-px bg-[#cfd6de]" aria-hidden />
                <span className="flex items-center gap-1.5">
                  <Timer className="size-4 sm:size-5" aria-hidden /> {time}
                </span>
              </span>
            </div>
          </div>
          {/* Illustrative replay controls */}
          <div className="flex items-center gap-4 px-4 pt-3" aria-hidden>
            <span className="grid size-9 place-items-center rounded-full bg-[#0d4fd6] text-white">
              <Play className="size-4 fill-current" />
            </span>
            <span className="text-ink text-sm">0:00</span>
            <span className="relative h-1.5 flex-1 rounded-full bg-[#d5dbe2]">
              <span
                className="absolute inset-y-0 left-0 rounded-full bg-[#0d4fd6]"
                style={{ width: `${progress * 100}%` }}
              />
              <span
                className="absolute top-1/2 size-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-[#0d4fd6] bg-white"
                style={{ left: `${progress * 100}%` }}
              />
            </span>
            <span className="text-ink text-sm">{total}</span>
          </div>
          <div className="px-4 pt-3 pb-4">
            <ElevationWithAxis
              profile={replayProfile}
              range={[780, 1520]}
              ticks={[1480, 1200, 1000, 820]}
            />
          </div>
          <figcaption className="sr-only">
            {name}: {distanceKm} km in {time}, climbing from about 820 m to 1,480 m.
          </figcaption>
        </figure>
      </Container>
    </section>
  );
}

/* ---------- Ride analytics (lean) ---------- */

export function RideTrackerLean() {
  return (
    <section aria-labelledby="turns-title" className="bg-[#0c1a31]">
      <Container className="grid items-center gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)]">
        <div className="relative order-2 aspect-[440/257] md:order-1">
          <SmartImage
            src={rideTrackerImages.lean}
            alt={`Lean angle gauge: ${lean.left}° left and ${lean.right}° right`}
            fill
            sizes="(min-width: 768px) 52vw, 100vw"
            className="[mask-image:linear-gradient(90deg,transparent,#000_6%,#000_94%,transparent)] object-cover"
          />
        </div>
        <div className="order-1 pt-8 md:order-2 md:py-0">
          <FeatureEyebrow icon={ChartNoAxesColumnIncreasing} className={onDark}>
            Ride analytics
          </FeatureEyebrow>
          <h2 id="turns-title" className={cn(featureHeadline, "mt-4 text-white")}>
            How did you take
            <br />
            the turns?
          </h2>
          <p className="mt-3 max-w-[420px] text-xl leading-snug text-white/95">
            Review left and right lean angles and the number of turns after your ride.
          </p>
        </div>
      </Container>
    </section>
  );
}

/* ---------- My rides ---------- */

export function RideTrackerMyRides() {
  return (
    <section aria-labelledby="my-rides-title" className="bg-white py-7">
      <Container className="grid items-center gap-8 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1fr)]">
        <div>
          <FeatureEyebrow icon={History}>My rides</FeatureEyebrow>
          <h2 id="my-rides-title" className={cn(featureHeadline, "mt-5")}>
            Your rides, all in
            <br />
            one place.
          </h2>
          <p className="text-ink mt-4 max-w-[340px] text-lg leading-snug">
            Switch between solo and group rides. Find past routes by map or list and share a ride
            summary.
          </p>
        </div>
        <MyRidesCard rides={pastRides} />
      </Container>
    </section>
  );
}
