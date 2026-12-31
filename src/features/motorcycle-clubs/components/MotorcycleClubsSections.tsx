import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  ChevronRight,
  Clock,
  EllipsisVertical,
  MapPin,
  MapPinned,
  Search,
  Users,
} from "lucide-react";
import { Container } from "@/components/layout/Container";
import { FeatureEyebrow, featureHeadline } from "@/components/shared/FeatureEyebrow";
import { SmartImage } from "@/components/shared/SmartImage";
import { StoreBadges } from "@/components/shared/StoreBadges";
import { ButtonLink } from "@/components/ui/button";
import { PhoneFrame } from "@/features/partnership/components/PhoneMockups";
import { cn } from "@/lib/utils";
import {
  motorcycleClubsImages,
  phoneClubs,
  sampleClubHref,
  sundayRide,
} from "../motorcycle-clubs-page";
import { NearbyClubs } from "./NearbyClubs";

const onDark = "text-white [&>span:last-child]:text-[#4fb3f0]";

function ArrowLink({ href, children }: { href: string; children: string }) {
  return (
    <Link
      href={href}
      className="group font-display text-primary hover:text-primary-hover inline-flex items-center gap-1.5 text-[26px] font-bold"
    >
      {children}
      <ArrowRight className="size-6 transition-transform group-hover:translate-x-0.5" aria-hidden />
    </Link>
  );
}

/* ---------- Hero ---------- */

function ClubsScreen() {
  return (
    <div className="px-3 pt-2.5">
      <div className="text-ink flex items-center gap-3">
        <ArrowLeft className="size-4" />
        <span className="font-display flex-1 text-[19px] font-bold">Clubs</span>
        <EllipsisVertical className="size-4" />
      </div>
      <div className="mt-2 grid grid-cols-3 gap-1.5 text-center text-[8.5px] font-semibold">
        <span className="rounded-[5px] bg-[#1d5fe0] py-1 text-white">All</span>
        <span className="text-ink rounded-[5px] bg-[#e4ebf5] py-1">My Clubs</span>
        <span className="text-ink rounded-[5px] bg-[#e4ebf5] py-1">Featured</span>
      </div>
      <p className="mt-2 flex items-center gap-1.5 rounded-[5px] border border-[#d5dae0] px-2 py-1 text-[8px] text-[#5c6470]">
        <Search className="size-2.5" /> Search clubs
      </p>
      <ul className="mt-2 space-y-2">
        {phoneClubs.map((c) => (
          <li
            key={c.name}
            className="overflow-hidden rounded-[6px] border border-[#e1e6ec] bg-white shadow-sm"
          >
            <div className="relative aspect-[191/84]">
              <SmartImage src={c.image} alt="" fill sizes="230px" className="object-cover" />
            </div>
            <div className="flex items-center px-1.5 py-1">
              <span className="flex-1">
                <span className="font-display text-ink block text-[12.5px] leading-tight font-bold">
                  {c.name}
                </span>
                <span className="text-ink flex items-center gap-0.5 text-[7.5px]">
                  <MapPin className="size-2.5" /> {c.city}
                </span>
              </span>
              <ChevronRight className="size-3" />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function MotorcycleClubsHero() {
  return (
    <section
      aria-labelledby="clubs-title"
      className="relative isolate overflow-hidden bg-[#0e1622]"
    >
      <div className="absolute inset-y-0 left-0 -z-20 w-full lg:w-[68%]">
        <SmartImage
          src={motorcycleClubsImages.hero}
          alt=""
          fill
          priority
          sizes="(min-width: 1024px) 68vw, 100vw"
          className="object-cover object-right"
        />
        {/* Dark on the left behind the copy, fading into the photo; soft edge on the right */}
        <div className="absolute inset-0 bg-[linear-gradient(90deg,#0e1622_0%,#0e1622_48%,rgba(14,22,34,0.6)_55%,rgba(14,22,34,0)_63%,rgba(14,22,34,0)_88%,#0e1622_100%)] max-lg:bg-[#0e1622]/75" />
      </div>
      <div className="absolute inset-y-0 right-0 -z-10 hidden w-[32%] bg-[radial-gradient(ellipse_at_60%_40%,rgba(255,138,50,0.22),transparent_65%)] lg:block" />

      <Container className="grid items-center gap-10 py-12 lg:min-h-[416px] lg:grid-cols-[minmax(0,1fr)_minmax(0,0.75fr)_230px] lg:py-6">
        <div>
          <nav aria-label="Breadcrumb">
            <ol className="font-display flex items-center gap-1.5 text-xl font-semibold text-white uppercase">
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
              <li aria-current="page">Motorcycle Clubs</li>
            </ol>
          </nav>
          <FeatureEyebrow icon={Users} className={cn("mt-4", onDark)}>
            Motorcycle clubs
          </FeatureEyebrow>
          <h1
            id="clubs-title"
            className="font-display mt-3 text-6xl leading-[0.9] font-extrabold text-white uppercase md:text-[58px]"
          >
            Find your club.
            <br />
            <span className="text-primary">Ride together.</span>
          </h1>
          <p className="mt-4 max-w-[270px] text-lg leading-snug text-white/95">
            Discover motorcycle clubs near you and join their next ride.
          </p>
          <StoreBadges className="mt-6" />
        </div>

        <div className="hidden lg:block" aria-hidden />

        <PhoneFrame className="mx-auto w-[226px] max-w-full rounded-[36px] p-[6px] ring-2 ring-white/40 lg:mr-0">
          <ClubsScreen />
        </PhoneFrame>
      </Container>
    </section>
  );
}

/* ---------- Club discovery ---------- */

export function MotorcycleClubsDiscovery() {
  return (
    <section aria-labelledby="discovery-title" className="bg-white py-8">
      <Container className="grid items-center gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.1fr)]">
        <div>
          <FeatureEyebrow icon={MapPinned}>Club discovery</FeatureEyebrow>
          <h2 id="discovery-title" className={cn(featureHeadline, "text-ink mt-5")}>
            Who rides near me?
          </h2>
          <p className="text-ink mt-3 max-w-[310px] text-lg leading-snug">
            Explore local clubs, from Sunday breakfast groups to long-distance tourers.
          </p>
          <div className="mt-4">
            <ArrowLink href="/clubs">Explore clubs</ArrowLink>
          </div>
        </div>
        <NearbyClubs />
      </Container>
    </section>
  );
}

/* ---------- Club profile ---------- */

export function MotorcycleClubsProfile() {
  return (
    <section
      aria-labelledby="profile-title"
      className="relative isolate overflow-hidden bg-[#0d2240]"
    >
      <div className="absolute inset-y-0 left-0 -z-20 w-full md:w-[63%]">
        <SmartImage
          src={motorcycleClubsImages.profile}
          alt="Nandi Riders club members posing with their motorcycles"
          fill
          sizes="(min-width: 768px) 63vw, 100vw"
          className="object-cover object-left"
        />
      </div>
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(13,34,64,0)_0%,rgba(13,34,64,0)_52%,#0d2240_63%)] max-md:bg-[#0d2240]/80" />
      <Container className="grid py-10 md:min-h-[292px] md:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] md:py-6">
        <div className="md:col-start-2 md:self-center">
          <FeatureEyebrow icon={Users} className={onDark}>
            Club profile
          </FeatureEyebrow>
          <h2 id="profile-title" className={cn(featureHeadline, "mt-3 text-white")}>
            Is this my kind
            <br />
            of club?
          </h2>
          <p className="mt-2 max-w-[290px] text-lg leading-snug text-white/95">
            Meet the members, browse ride albums and look back at past events.
          </p>
          <ButtonLink
            href={sampleClubHref}
            className="bg-primary hover:bg-primary-hover font-display mt-4 h-10 rounded-[6px] px-5 text-[22px]"
          >
            View club profile <ArrowRight className="size-5" aria-hidden />
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}

/* ---------- Upcoming rides ---------- */

export function MotorcycleClubsUpcoming() {
  const { title, city, meeting, flagOff } = sundayRide;
  const facts = [
    { icon: MapPin, label: null, value: city },
    { icon: Clock, label: "Meeting", value: meeting },
    { icon: Clock, label: "Flag-off", value: flagOff },
  ];
  return (
    <section aria-labelledby="upcoming-title" className="bg-white py-8">
      <Container className="grid items-center gap-8 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.15fr)]">
        <div>
          <FeatureEyebrow icon={CalendarDays}>Upcoming rides</FeatureEyebrow>
          <h2 id="upcoming-title" className={cn(featureHeadline, "text-ink mt-5")}>
            What&apos;s the plan
            <br />
            for Sunday?
          </h2>
          <p className="text-ink mt-3 max-w-[260px] text-lg leading-snug">
            Check the meeting point and flag-off time before you join.
          </p>
          <div className="mt-4">
            <ArrowLink href="/events">Join a ride</ArrowLink>
          </div>
        </div>
        <article className="rounded-[10px] border-2 border-[#d6e4f2] bg-white p-2.5 shadow-[0_6px_20px_rgba(17,20,24,0.06)]">
          <div className="relative aspect-[486/133] overflow-hidden rounded-[6px]">
            <SmartImage
              src={motorcycleClubsImages.sundayRide}
              alt="Sunrise over the winding road up Nandi Hills"
              fill
              sizes="(min-width: 1024px) 55vw, 100vw"
              className="object-cover"
            />
          </div>
          <h3 className="font-display text-ink mt-2 px-1 text-[26px] leading-tight font-bold">
            {title}
          </h3>
          <div className="mt-1.5 flex flex-col gap-3 px-1 pb-1 sm:flex-row sm:items-center">
            <dl className="grid flex-1 grid-cols-3 items-center divide-x divide-[#c9d0d8] sm:flex">
              {facts.map(({ icon: Icon, label, value }) => (
                <div
                  key={label ?? value}
                  className="flex items-center gap-1.5 px-2 first:pl-0 sm:gap-2 sm:px-3"
                >
                  <Icon className="text-ink size-4 shrink-0 sm:size-5" aria-hidden />
                  <div className="flex flex-col-reverse leading-tight">
                    <dd className="text-ink text-base whitespace-nowrap sm:text-lg">{value}</dd>
                    <dt className={cn("text-ink text-xs sm:text-sm", !label && "sr-only")}>
                      {label ?? "Location"}
                    </dt>
                  </div>
                </div>
              ))}
            </dl>
            <ButtonLink
              href="/events"
              className="bg-primary hover:bg-primary-hover font-display h-9 rounded-[6px] px-4 text-xl max-sm:w-full"
            >
              Join Ride
            </ButtonLink>
          </div>
        </article>
      </Container>
    </section>
  );
}

/* ---------- Club leaders strip ---------- */

export function MotorcycleClubsLeadStrip() {
  return (
    <div className="bg-white pb-3">
      <Container>
        <aside className="bg-secondary-tint flex flex-col gap-3 rounded-[8px] px-5 py-3 md:flex-row md:items-center">
          <p className="flex items-center gap-3.5">
            <Users className="text-secondary size-9 shrink-0" strokeWidth={1.6} aria-hidden />
            <span className="bg-ink h-7 w-px opacity-40" aria-hidden />
            <span className="font-display text-secondary text-2xl font-bold md:text-[28px]">
              Already lead a club?
            </span>
          </p>
          <span className="bg-ink hidden h-9 w-px opacity-30 md:ml-4 md:block" aria-hidden />
          <p className="text-ink max-w-[240px] text-[15px] leading-snug md:ml-2">
            Organise rides, manage members and follow club growth.
          </p>
          <Link
            href="/clubs/new"
            className="group font-display text-primary hover:text-primary-hover inline-flex items-center gap-1.5 text-2xl font-bold md:ml-auto"
          >
            Explore club management
            <ArrowRight
              className="size-5 transition-transform group-hover:translate-x-0.5"
              aria-hidden
            />
          </Link>
        </aside>
      </Container>
    </div>
  );
}
