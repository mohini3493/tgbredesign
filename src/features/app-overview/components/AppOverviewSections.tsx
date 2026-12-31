import Link from "next/link";
import type { ComponentType, ReactNode, SVGProps } from "react";
import {
  ArrowRight,
  CalendarDays,
  Coffee,
  Flag,
  Fuel,
  Gauge,
  MapPin,
  MapPinned,
  ReceiptText,
  Route,
  Users,
  Warehouse,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { Container } from "@/components/layout/Container";
import { ElevationChart } from "@/components/shared/ElevationChart";
import { FeatureEyebrow } from "@/components/shared/FeatureEyebrow";
import { SmartImage } from "@/components/shared/SmartImage";
import { StoreBadges } from "@/components/shared/StoreBadges";
import { ButtonLink } from "@/components/ui/button";
import { replayProfile } from "@/features/ride-tracker/ride-tracker-page";
import { cn } from "@/lib/utils";
import {
  appImages,
  featuredClub,
  lastServiceTag,
  memberGrowth,
  mileageExample,
  plannedRide,
  sharedExpenses,
} from "../app-overview-page";

const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

/** Broadcast-waves icon for group ride tracking (lucide has no filled "live" pin). */
function LiveIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      {...props}
    >
      <circle cx="12" cy="12" r="2.5" fill="currentColor" />
      <path d="M8.5 8.5a5 5 0 0 0 0 7M15.5 8.5a5 5 0 0 1 0 7M5.6 5.6a9 9 0 0 0 0 12.8M18.4 5.6a9 9 0 0 1 0 12.8" />
    </svg>
  );
}

/* ---------- Shared row layout ---------- */

type Tone = "white" | "grey" | "navy";
const toneBg: Record<Tone, string> = {
  white: "bg-white",
  grey: "bg-[#f1f4f8]",
  navy: "bg-[#0c1e3a]",
};

/** One app feature: eyebrow, question headline, line of copy and an arrow link, beside its media. */
function FeatureRow({
  id,
  icon,
  eyebrow,
  title,
  text,
  link,
  media,
  mediaFirst = false,
  tone = "white",
}: {
  id: string;
  icon: LucideIcon | ComponentType<SVGProps<SVGSVGElement>>;
  eyebrow: string;
  title: ReactNode;
  text: string;
  link: { href: string; label: string };
  media: ReactNode;
  mediaFirst?: boolean;
  tone?: Tone;
}) {
  const dark = tone === "navy";
  return (
    <section aria-labelledby={id} className={cn(toneBg[tone], "py-6 md:py-4")}>
      <Container
        className={cn(
          "grid grid-cols-[minmax(0,1fr)] items-center gap-8 md:gap-12",
          mediaFirst
            ? "md:grid-cols-[minmax(0,1fr)_minmax(0,0.95fr)]"
            : "md:grid-cols-[minmax(0,0.95fr)_minmax(0,1fr)]",
        )}
      >
        <div className={cn(mediaFirst && "md:order-2")}>
          <FeatureEyebrow
            icon={icon}
            className={dark ? "text-white [&>span:last-child]:text-[#4fb3f0]" : "text-ink"}
          >
            {eyebrow}
          </FeatureEyebrow>
          <h2
            id={id}
            className={cn(
              "font-display mt-4 text-[44px] leading-[0.95] font-extrabold tracking-tight uppercase md:text-[52px]",
              dark ? "text-white" : "text-ink",
            )}
          >
            {title}
          </h2>
          <p
            className={cn(
              "mt-3 max-w-[380px] text-xl leading-snug",
              dark ? "text-white/95" : "text-ink",
            )}
          >
            {text}
          </p>
          <Link
            href={link.href}
            className="group font-display text-primary hover:text-primary-hover mt-3 inline-flex items-center gap-2 text-[28px] font-bold uppercase"
          >
            {link.label}
            <ArrowRight
              className="size-6 transition-transform group-hover:translate-x-0.5"
              aria-hidden
            />
          </Link>
        </div>
        <div className={cn(mediaFirst && "md:order-1")}>{media}</div>
      </Container>
    </section>
  );
}

/** Photo with an HTML card laid over it. Card sizes use container units so it stays put at any width. */
function PhotoWithCard({
  src,
  alt,
  aspect,
  children,
}: {
  src: string;
  alt: string;
  aspect: string;
  children: ReactNode;
}) {
  return (
    <div
      className="@container relative overflow-hidden rounded-[12px] shadow-[0_8px_22px_rgba(17,20,24,0.14)]"
      style={{ aspectRatio: aspect }}
    >
      <SmartImage
        src={src}
        alt={alt}
        fill
        sizes="(min-width: 768px) 48vw, 100vw"
        className="object-cover"
      />
      {children}
    </div>
  );
}

/* ---------- Hero ---------- */

export function AppHero() {
  return (
    <section aria-labelledby="app-title" className="relative isolate overflow-hidden bg-[#141a17]">
      <SmartImage
        src={appImages.hero}
        alt=""
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover object-[70%_center]"
      />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(14,18,16,0.85)_0%,rgba(14,18,16,0.6)_30%,rgba(14,18,16,0.1)_52%,rgba(14,18,16,0)_65%)] max-md:bg-black/55" />
      <Container className="py-12 md:min-h-[352px] md:py-10">
        <nav aria-label="Breadcrumb">
          <ol className="font-display flex items-center gap-1.5 text-2xl font-semibold text-white uppercase">
            <li>
              <Link href="/" className="hover:text-primary transition-colors">
                Home
              </Link>
            </li>
            <li aria-hidden>&gt;</li>
            <li aria-current="page">App</li>
          </ol>
        </nav>
        <h1
          id="app-title"
          className="font-display mt-4 text-6xl leading-[0.95] font-extrabold tracking-tight text-white uppercase md:text-[70px]"
        >
          Find your crew.
          <br />
          <span className="text-primary">Ride together.</span>
        </h1>
        <StoreBadges className="mt-6" />
      </Container>
    </section>
  );
}

/* ---------- Motorcycle clubs ---------- */

export function AppClubs() {
  return (
    <FeatureRow
      id="app-clubs"
      icon={Users}
      eyebrow="Motorcycle clubs"
      title="Who rides near me?"
      text="Discover local clubs and their upcoming rides."
      link={{ href: "/motorcycle-clubs", label: "Find a club" }}
      media={
        <article className="@container overflow-hidden rounded-[10px] border border-[#d5dae0] bg-white shadow-[0_6px_20px_rgba(17,20,24,0.08)]">
          <div className="relative aspect-[497/170]">
            <SmartImage
              src={appImages.clubs}
              alt="Club riders sharing tea at a roadside stall"
              fill
              sizes="(min-width: 768px) 48vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-3 px-4 py-3 @md:flex-nowrap @md:px-5">
            <span className="relative size-12 shrink-0 overflow-hidden rounded-full ring-2 ring-[#1f2328] @md:size-14">
              <SmartImage
                src={appImages.clubAvatar}
                alt=""
                fill
                sizes="56px"
                className="scale-110 object-cover"
              />
            </span>
            <span className="hidden h-9 w-px bg-[#c9d0d8] @md:block" aria-hidden />
            <div className="min-w-0 flex-1">
              <h3 className="font-display text-ink text-xl leading-tight font-bold uppercase @md:text-2xl">
                {featuredClub.name}
              </h3>
              <p className="text-ink flex items-center gap-1.5 text-sm">
                <MapPin className="size-4" aria-hidden /> {featuredClub.location}
              </p>
            </div>
            <ButtonLink
              href="/motorcycle-clubs"
              className="font-display text-primary hover:bg-primary max-@md:w-full h-10 shrink-0 rounded-[6px] border-2 border-current bg-white px-3.5 text-lg uppercase shadow-none hover:border-transparent hover:text-white"
            >
              Join club
            </ButtonLink>
          </div>
        </article>
      }
    />
  );
}

/* ---------- Ride planner ---------- */

export function AppRidePlanner() {
  const facts = [
    { icon: CalendarDays, label: "Meeting", value: plannedRide.meeting },
    { icon: Flag, label: "Flag-off", value: plannedRide.flagOff },
  ];
  return (
    <FeatureRow
      id="app-planner"
      tone="grey"
      mediaFirst
      icon={MapPinned}
      eyebrow="Ride planner"
      title="Where do we meet?"
      text="Set a meeting point, flag-off time and rider limit."
      link={{ href: "/rides", label: "Plan a ride" }}
      media={
        <PhotoWithCard
          src={appImages.ridePlanner}
          alt="Clouds below the Nandi Hills summit at sunrise"
          aspect="476 / 239"
        >
          <dl className="absolute inset-x-[2.6%] bottom-[3.5%] flex min-h-[23%] items-center rounded-[1.4cqw] bg-white px-[3cqw] py-1.5 shadow-[0_4px_14px_rgba(17,20,24,0.15)]">
            <div className="flex flex-1 items-center gap-[1.6cqw]">
              <MapPin className="text-ink size-[4.4cqw] shrink-0" aria-hidden />
              <dt className="sr-only">Ride</dt>
              <dd className="font-display text-ink text-[max(12px,4cqw)] font-bold whitespace-nowrap uppercase">
                {plannedRide.name}
              </dd>
            </div>
            {facts.map(({ icon: Icon, label, value }) => (
              <div
                key={label}
                className="flex items-center gap-[1.6cqw] border-l border-[#d5dae0] pl-[3.4cqw] not-last:pr-[3.4cqw]"
              >
                <Icon className="text-ink size-[4.4cqw] shrink-0" aria-hidden />
                <div className="font-display text-ink flex flex-col-reverse leading-none font-bold uppercase">
                  <dd className="text-[max(12px,3.5cqw)]">{value}</dd>
                  <dt className="text-[max(9px,2.6cqw)]">{label}</dt>
                </div>
              </div>
            ))}
          </dl>
        </PhotoWithCard>
      }
    />
  );
}

/* ---------- Group ride tracking ---------- */

export function AppGroupTracking() {
  return (
    <FeatureRow
      id="app-tracking"
      tone="navy"
      icon={LiveIcon}
      eyebrow="Group ride tracking"
      title={
        <>
          Where&apos;s the rest of
          <br />
          the group?
        </>
      }
      text="Preview rider locations and quick updates."
      link={{ href: "/group-ride-tracking", label: "See the demo" }}
      media={
        <div className="relative aspect-[529/231]">
          <SmartImage
            src={appImages.liveRidePhone}
            alt="Live Ride map showing riders along the route from Bengaluru to Nandi Hills"
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-contain"
          />
        </div>
      }
    />
  );
}

/* ---------- Ride tracker ---------- */

export function AppRideTracker() {
  return (
    <FeatureRow
      id="app-tracker"
      mediaFirst
      icon={Gauge}
      eyebrow="Ride tracker"
      title="How far did I ride?"
      text="Review your route, speed and elevation."
      link={{ href: "/ride-tracker", label: "Explore ride tracking" }}
      media={
        <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,0.95fr)] gap-4 rounded-[10px] border border-[#d5dae0] bg-white p-3 shadow-[0_6px_20px_rgba(17,20,24,0.06)]">
          <div className="relative aspect-[239/174] overflow-hidden rounded-[4px]">
            <SmartImage
              src={appImages.rideTracker}
              alt="Rider on the winding road to Nandi Hills"
              fill
              sizes="(min-width: 768px) 24vw, 50vw"
              className="object-cover"
            />
          </div>
          <div className="flex flex-col">
            <p className="font-display text-ink flex items-center gap-3 border-b border-[#e1e6ec] py-3 text-2xl font-bold uppercase">
              <Route className="size-6" aria-hidden /> Nandi Hills Ride
            </p>
            <ElevationChart
              profile={replayProfile}
              range={[500, 1650]}
              className="mt-auto -mr-3 h-[58%]"
            />
          </div>
        </div>
      }
    />
  );
}

/* ---------- Expense manager ---------- */

export function AppExpenses() {
  const total = sharedExpenses.reduce((sum, e) => sum + e.amount, 0);
  return (
    <FeatureRow
      id="app-expenses"
      icon={ReceiptText}
      eyebrow="Expense manager"
      title="Who paid for what?"
      text="Attach receipts, submit claims and check group balances."
      link={{ href: "/expense-manager", label: "Explore expenses" }}
      media={
        <PhotoWithCard
          src={appImages.expenses}
          alt="Prayer flags on a Himalayan pass"
          aspect="474 / 256"
        >
          <div className="absolute top-[24%] right-[6.4%] left-[19%] rounded-[2cqw] bg-white px-[2.4cqw] py-[2cqw] shadow-[0_6px_18px_rgba(17,20,24,0.18)]">
            <ul className="divide-y divide-[#e1e6ec]">
              {sharedExpenses.map((e) => {
                const Icon = e.kind === "fuel" ? Fuel : Coffee;
                return (
                  <li
                    key={e.label}
                    className="flex items-center gap-[2.4cqw] px-[1.2cqw] py-[1.6cqw]"
                  >
                    <Icon className="text-primary size-[5.4cqw]" aria-hidden />
                    <span className="font-display text-ink flex-1 text-[3.8cqw] font-bold uppercase">
                      {e.label}
                    </span>
                    <span className="font-display text-ink text-[4.2cqw] font-bold">
                      {inr(e.amount)}
                    </span>
                    <ReceiptText
                      className="text-ink size-[4.6cqw]"
                      strokeWidth={1.5}
                      aria-label="Receipt attached"
                    />
                  </li>
                );
              })}
            </ul>
            <p className="font-display text-ink mt-[0.8cqw] flex items-center justify-between rounded-[1.4cqw] bg-[#e4eefa] px-[2cqw] py-[1.4cqw] text-[4.8cqw] font-bold uppercase">
              Total <span className="text-[5.2cqw]">{inr(total)}</span>
            </p>
          </div>
        </PhotoWithCard>
      }
    />
  );
}

/* ---------- Digital garage ---------- */

export function AppGarage() {
  return (
    <FeatureRow
      id="app-garage"
      tone="grey"
      mediaFirst
      icon={Warehouse}
      eyebrow="Digital garage"
      title={
        <>
          When did I last
          <br />
          service my bike?
        </>
      }
      text="Track parts, service dates and costs for each bike."
      link={{ href: "/digital-garage", label: "Explore your garage" }}
      media={
        <PhotoWithCard
          src={appImages.garage}
          alt="Adventure motorcycle parked in a workshop"
          aspect="473 / 289"
        >
          <p className="font-display text-ink absolute bottom-[4.5%] left-[4.6%] flex h-[14.5%] items-center gap-[2.4cqw] rounded-[2cqw] bg-white px-[3.2cqw] text-[4.2cqw] font-bold uppercase shadow-[0_4px_14px_rgba(17,20,24,0.2)]">
            <Wrench className="text-primary size-[4.8cqw]" aria-hidden />
            <span className="h-[50%] w-px bg-[#9aa3ad]" aria-hidden />
            {lastServiceTag}
          </p>
        </PhotoWithCard>
      }
    />
  );
}

/* ---------- Mileage calculator ---------- */

export function AppMileage() {
  const { distanceKm, fuelL } = mileageExample;
  const fields = [
    { label: "Distance", value: distanceKm, unit: "km" },
    { label: "Fuel", value: fuelL, unit: "L" },
  ];
  return (
    <FeatureRow
      id="app-mileage"
      icon={Fuel}
      eyebrow="Mileage calculator"
      title={
        <>
          What mileage
          <br />
          am I getting?
        </>
      }
      text="See how far you ride on a litre of fuel."
      link={{ href: "/mileage-calculator", label: "Calculate mileage" }}
      media={
        <div className="rounded-[8px] bg-[#0c1e3a] p-[clamp(16px,7%,36px)]">
          <dl className="rounded-[10px] bg-white px-4 pt-3 pb-3 shadow-[0_6px_20px_rgba(0,0,0,0.2)]">
            {fields.map((f) => (
              <div
                key={f.label}
                className="grid grid-cols-[110px_1fr] items-center gap-4 py-2 first:pt-1 sm:grid-cols-[140px_1fr]"
              >
                <dt className="font-display text-ink pl-3 text-xl font-bold uppercase">
                  {f.label}
                </dt>
                <dd className="flex h-11 overflow-hidden rounded-[6px] border-2 border-[#d5dae0]">
                  <span className="font-display text-ink flex flex-1 items-center px-4 text-2xl font-bold">
                    {f.value}
                  </span>
                  <span className="font-display text-ink grid w-14 place-items-center bg-[#eef1f5] text-xl font-bold uppercase">
                    {f.unit}
                  </span>
                </dd>
              </div>
            ))}
            <div className="mt-3 flex items-center justify-between rounded-[8px] bg-[#e4eefa] px-4 py-2.5">
              <dt className="font-display text-ink text-2xl font-bold uppercase">Mileage</dt>
              <dd className="font-display text-ink text-[44px] leading-none font-bold uppercase">
                {distanceKm / fuelL} km/L
              </dd>
            </div>
          </dl>
        </div>
      }
    />
  );
}

/* ---------- Club management ---------- */

function GrowthSparkline() {
  const max = Math.max(...memberGrowth);
  const min = Math.min(...memberGrowth) * 0.8;
  const pts = memberGrowth.map((v, i) => [
    (i / (memberGrowth.length - 1)) * 236 + 2,
    58 - ((v - min) / (max - min)) * 50,
  ]);
  const line = pts.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join(" ");
  return (
    <svg viewBox="0 0 240 64" className="h-auto w-full overflow-visible" aria-hidden>
      <path d={`${line} L238 64 L2 64 Z`} fill="#4b98bf" opacity="0.22" />
      <path d={line} fill="none" stroke="#1d5fe0" strokeWidth="2.5" />
      {pts.map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r="4" fill="#fff" stroke="#1d5fe0" strokeWidth="2.5" />
      ))}
    </svg>
  );
}

export function AppClubManagement() {
  return (
    <FeatureRow
      id="app-club-tools"
      tone="grey"
      mediaFirst
      icon={Users}
      eyebrow="Club management"
      title={
        <>
          How do I run
          <br />
          my club?
        </>
      }
      text="Manage members, organise events and track growth."
      link={{ href: "/clubs/new", label: "Explore club tools" }}
      media={
        <PhotoWithCard
          src={appImages.clubManagement}
          alt="TGB riders club members chatting at a meetup"
          aspect="473 / 278"
        >
          <figure className="absolute top-[63%] left-[22%] w-[61%] rounded-[2cqw] bg-white px-[3.4cqw] pt-[2.4cqw] pb-[2cqw] shadow-[0_6px_18px_rgba(17,20,24,0.2)]">
            <figcaption className="font-display text-ink flex items-center gap-[2cqw] text-[3.4cqw] font-bold uppercase">
              <Users className="text-primary size-[4.6cqw]" aria-hidden />
              <span className="h-[3.4cqw] w-px bg-[#9aa3ad]" aria-hidden />
              Member growth
            </figcaption>
            <div className="mt-[1.6cqw]">
              <GrowthSparkline />
            </div>
          </figure>
        </PhotoWithCard>
      }
    />
  );
}
