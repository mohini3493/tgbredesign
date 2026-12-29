import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  ChevronRight,
  ChevronUp,
  ChevronsRight,
  Coffee,
  EllipsisVertical,
  Fuel,
  MapPinned,
  MessageCircleMore,
  Navigation,
  Play,
  Star,
  TriangleAlert,
  UsersRound,
  type LucideIcon,
} from "lucide-react";
import { Container } from "@/components/layout/Container";
import { FeatureEyebrow, featureHeadline } from "@/components/shared/FeatureEyebrow";
import { SmartImage } from "@/components/shared/SmartImage";
import { ButtonLink } from "@/components/ui/button";
import { AppPromptZone } from "@/features/home/components/AppPrompt";
import { PhoneFrame } from "@/features/partnership/components/PhoneMockups";
import { cn } from "@/lib/utils";
import {
  groupRideImages,
  quickUpdates,
  ridingTogether,
  type QuickUpdate,
  type RideStatus,
} from "../group-ride-page";

/* ---------- Hero ---------- */

function GroupRideScreen() {
  return (
    <div className="absolute inset-x-0 top-[18px] bottom-0 flex flex-col">
      <div className="flex items-center gap-2.5 px-3.5 py-2 text-white">
        <ArrowLeft className="size-4" />
        <span className="font-display text-[17px] font-bold">Group Ride Demo</span>
        <EllipsisVertical className="ml-auto size-4" />
      </div>
      <div className="relative flex-1">
        <SmartImage
          src={groupRideImages.phoneMap}
          alt=""
          fill
          sizes="300px"
          className="object-cover object-top"
        />
        <div className="absolute inset-x-1.5 bottom-1.5 rounded-[14px] bg-[#0f1a22]/95 px-3 pt-1.5 pb-3">
          <span className="mx-auto block h-1 w-8 rounded-full bg-white/40" />
          <p className="font-display mt-1.5 flex items-center justify-between text-[14px] font-semibold text-white">
            Riding together <ChevronUp className="size-4" />
          </p>
          <div className="mt-2 flex items-center gap-2">
            {ridingTogether.map((r) => (
              <span
                key={r.name}
                className="relative size-9 overflow-hidden rounded-full ring-2 ring-white/80"
              >
                <SmartImage
                  src={r.avatar}
                  alt=""
                  fill
                  sizes="36px"
                  className="scale-110 object-cover"
                />
              </span>
            ))}
            <span className="grid size-9 place-items-center rounded-full bg-white/20 text-[11px] font-bold text-white">
              +3
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function GroupRideHero() {
  return (
    <section
      aria-labelledby="group-ride-title"
      className="relative isolate overflow-hidden bg-[#13201f]"
    >
      {/* Riders on the hill road, between the copy and the phone */}
      <div className="absolute inset-0 -z-20 md:inset-y-0 md:left-[34%] md:w-[44%] md:[mask-image:linear-gradient(90deg,transparent,#000_22%,#000_85%,transparent)]">
        <SmartImage
          src={groupRideImages.hero}
          alt=""
          fill
          priority
          sizes="(min-width: 768px) 44vw, 100vw"
          className="object-cover object-[50%_60%]"
        />
      </div>
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_55%_0%,rgba(255,160,70,0.35),transparent_45%),linear-gradient(90deg,rgba(15,26,34,0.9)_0%,rgba(15,26,34,0.55)_34%,rgba(15,26,34,0)_46%)] max-md:bg-[#0f1a22]/75" />

      <Container className="grid items-center gap-10 py-10 md:min-h-[600px] md:grid-cols-[minmax(0,1fr)_300px]">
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
                <Link href="/download" className="hover:text-primary transition-colors">
                  App
                </Link>
              </li>
              <li aria-hidden>&gt;</li>
              <li aria-current="page">Group Ride Tracking</li>
            </ol>
          </nav>
          <FeatureEyebrow
            icon={UsersRound}
            className="mt-4 text-white [&>span:last-child]:text-[#4fb3f0]"
          >
            Motorcycle group ride tracking
          </FeatureEyebrow>
          <h1
            id="group-ride-title"
            className="font-display mt-3 text-6xl leading-[0.92] font-extrabold text-white uppercase md:text-7xl lg:text-[64px]"
          >
            One ride.
            <br />
            <span className="text-primary">One shared map.</span>
          </h1>
          <p className="mt-5 max-w-[340px] text-xl leading-snug text-white/95">
            See how your group can share positions and ride updates.
          </p>
          <AppPromptZone className="mt-7 inline-flex">
            <ButtonLink
              href="/download"
              className="bg-primary hover:bg-primary-hover font-display h-13 rounded-[8px] px-6 text-2xl"
            >
              <Play className="fill-current" /> Watch the demo
            </ButtonLink>
          </AppPromptZone>
        </div>

        <PhoneFrame
          dark
          className="mx-auto w-[280px] max-w-full rounded-[40px] p-[7px] ring-2 ring-white/40 md:mr-0"
        >
          <GroupRideScreen />
        </PhoneFrame>
      </Container>
    </section>
  );
}

/* ---------- Group map ---------- */

export function GroupRideMap() {
  return (
    <section aria-labelledby="group-map-title" className="bg-white py-6">
      <Container className="grid items-center gap-8 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1fr)]">
        <div>
          <FeatureEyebrow icon={MapPinned}>Group map</FeatureEyebrow>
          <h2 id="group-map-title" className={cn(featureHeadline, "mt-5")}>
            Where&apos;s the rest
            <br />
            of the group?
          </h2>
          <p className="text-ink mt-4 max-w-[330px] text-lg leading-snug">
            Check rider positions along the route and see when each location last updated.
          </p>
        </div>
        <div className="border-border relative aspect-[480/236] overflow-hidden rounded-[12px] border">
          <SmartImage
            src={groupRideImages.groupMap}
            alt="Demo map with the lead rider, marshal and you along the route"
            fill
            sizes="(min-width: 1024px) 58vw, 100vw"
            className="object-cover"
          />
        </div>
      </Container>
    </section>
  );
}

/* ---------- Quick updates ---------- */

const updateTone: Record<QuickUpdate, { icon: LucideIcon; tile: string; color: string }> = {
  way: { icon: Navigation, tile: "bg-[#ddf5e3]", color: "text-[#1f9d4c]" },
  break: { icon: Coffee, tile: "bg-[#dcecfb]", color: "text-[#1a7fd1]" },
  fuel: { icon: Fuel, tile: "bg-[#fdefc8]", color: "text-[#d18a00]" },
  ahead: { icon: ChevronsRight, tile: "bg-[#ece4fb]", color: "text-[#7c4ddb]" },
  help: { icon: TriangleAlert, tile: "bg-[#fde2e2]", color: "text-[#e03131]" },
};

export function GroupRideUpdates() {
  return (
    <section
      aria-labelledby="updates-title"
      className="relative isolate overflow-hidden bg-[#0b1a33]"
    >
      <div className="absolute inset-y-0 right-0 -z-10 w-full md:w-[55%]">
        <SmartImage
          src={groupRideImages.fuelStop}
          alt=""
          fill
          sizes="(min-width: 768px) 55vw, 100vw"
          className="object-cover object-[70%_50%]"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,#0b1a33_0%,rgba(11,26,51,0.75)_30%,rgba(11,26,51,0)_65%),linear-gradient(180deg,rgba(11,26,51,0.4)_0%,rgba(11,26,51,0)_50%)] max-md:bg-[#0b1a33]/75" />
      </div>

      <Container className="grid items-center gap-8 py-9 md:grid-cols-[minmax(0,0.85fr)_minmax(0,1fr)]">
        <div className="order-2 rounded-[16px] bg-white px-5 pt-2.5 pb-5 md:order-1">
          <span className="mx-auto block h-1.5 w-12 rounded-full bg-[#d5dbe2]" aria-hidden />
          <h3 className="text-ink mt-3 text-[26px] font-bold tracking-tight">Share an update</h3>
          <ul className="mt-4 grid grid-cols-5 gap-2.5">
            {quickUpdates.map((u) => {
              const { icon: Icon, tile, color } = updateTone[u.id];
              return (
                <li key={u.id} className="flex flex-col items-center text-center">
                  <span
                    className={cn(
                      "grid aspect-square w-full place-items-center rounded-[10px]",
                      tile,
                    )}
                  >
                    <Icon className={cn("size-8", color)} strokeWidth={2} aria-hidden />
                  </span>
                  <span className="font-display text-ink mt-1.5 text-[17px] leading-[1.05] font-semibold">
                    {u.label}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="order-1 md:order-2">
          <FeatureEyebrow
            icon={MessageCircleMore}
            className="text-white [&>span:last-child]:text-[#4fb3f0]"
          >
            Quick updates
          </FeatureEyebrow>
          <h2 id="updates-title" className={cn(featureHeadline, "mt-4 text-white")}>
            Stopping for fuel?
          </h2>
          <p className="mt-3 max-w-[300px] text-xl leading-snug text-white/95">
            When parked, send a quick status to the group.
          </p>
        </div>
      </Container>
    </section>
  );
}

/* ---------- Rider list ---------- */

const statusBadge: Record<RideStatus, { icon: LucideIcon; className: string }> = {
  marshal: { icon: Star, className: "border border-primary text-primary bg-white" },
  break: { icon: Coffee, className: "bg-[#dcecfb] text-ink" },
  fuel: { icon: Fuel, className: "bg-[#fdefc8] text-ink" },
};

export function GroupRideRiders() {
  return (
    <section aria-labelledby="riders-title" className="bg-white py-6">
      <Container className="grid items-center gap-8 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1fr)]">
        <div>
          <FeatureEyebrow icon={UsersRound}>Rider list</FeatureEyebrow>
          <h2 id="riders-title" className={cn(featureHeadline, "mt-5")}>
            Who&apos;s riding
            <br />
            with you?
          </h2>
          <p className="text-ink mt-4 max-w-[330px] text-lg leading-snug">
            Find the ride marshal and check the latest update from each rider.
          </p>
        </div>

        <div className="border-border overflow-hidden rounded-[12px] border bg-white p-1">
          <p className="flex items-center gap-4 rounded-[8px] bg-[#0b1a33] px-5 py-2.5 text-white">
            <UsersRound className="size-6" aria-hidden />
            <span className="font-display text-2xl font-bold">Riding together</span>
            <span className="font-display ml-auto text-lg">{ridingTogether.length} riders</span>
          </p>
          <ul className="divide-border divide-y px-4">
            {ridingTogether.map((r) => {
              const { icon: Icon, className } = statusBadge[r.status];
              return (
                <li key={r.name} className="flex items-center gap-4 py-2.5">
                  <span className="relative size-[62px] shrink-0 overflow-hidden rounded-full">
                    <SmartImage
                      src={r.avatar}
                      alt=""
                      fill
                      sizes="62px"
                      className="scale-110 object-cover"
                    />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="flex flex-wrap items-center gap-3">
                      <span className="font-display text-ink text-2xl font-bold">{r.name}</span>
                      <span
                        className={cn(
                          "font-display inline-flex items-center gap-1.5 rounded-full px-3 py-0.5 text-base font-semibold",
                          className,
                        )}
                      >
                        <Icon className="size-4" aria-hidden /> {r.statusLabel}
                      </span>
                    </p>
                    <p className="text-ink mt-0.5 text-[15px]">Last update: {r.updated}</p>
                  </div>
                  <ChevronRight className="text-ink size-5 shrink-0" aria-hidden />
                </li>
              );
            })}
          </ul>
        </div>
      </Container>
    </section>
  );
}

/* ---------- Ride planner strip ---------- */

export function GroupRidePlannerStrip() {
  return (
    <div className="bg-white py-1">
      <Container>
        <aside className="bg-secondary-tint flex flex-col gap-3 rounded-[8px] px-5 py-3.5 lg:flex-row lg:items-center">
          <p className="flex items-center gap-3.5">
            <CalendarDays
              className="text-secondary size-9 shrink-0"
              strokeWidth={1.6}
              aria-hidden
            />
            <span className="bg-ink h-7 w-px opacity-40" aria-hidden />
            <span className="font-display text-secondary text-2xl font-bold md:text-[28px]">
              Planning a group ride?
            </span>
          </p>
          <p className="text-ink max-w-[240px] text-base leading-snug lg:ml-2 lg:border-l lg:border-[#b9cfe0] lg:pl-6">
            Set the meeting point and flag-off time.
          </p>
          <Link
            href="/rides"
            className="group font-display text-primary hover:text-primary-hover inline-flex items-center gap-1.5 text-2xl font-bold md:text-[26px] lg:ml-auto"
          >
            Explore Ride Planner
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
