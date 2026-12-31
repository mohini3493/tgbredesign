import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  ChevronRight,
  HardHat,
  MapPin,
  Mountain,
  Route,
  Settings,
  ShoppingBag,
  UsersRound,
  Waves,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import type { ComponentType, ReactNode, SVGProps } from "react";
import { Container } from "@/components/layout/Container";
import { MotorcycleIcon } from "@/components/shared/MotorcycleIcon";
import { SmartImage } from "@/components/shared/SmartImage";
import { StoreBadges } from "@/components/shared/StoreBadges";
import { cn } from "@/lib/utils";
import { guideCities, type CityGuide } from "../../city-guide";
import { CitySearch, CitySwitcher } from "./CityPickers";

type IconType = LucideIcon | ComponentType<SVGProps<SVGSVGElement>>;

/* ---------- Shared bits ---------- */

function SectionTitle({
  id,
  icon: Icon,
  children,
  action,
  className,
}: {
  id: string;
  icon: IconType;
  children: ReactNode;
  action?: { label: string; href: string };
  className?: string;
}) {
  return (
    <div className={cn("flex items-center justify-between gap-4", className)}>
      <h2 id={id} className="flex items-center gap-3">
        <Icon className="text-primary size-8 shrink-0" strokeWidth={2} aria-hidden />
        <span className="font-display text-ink text-3xl leading-none font-bold uppercase md:text-[34px]">
          {children}
        </span>
      </h2>
      {action && <BlueLink href={action.href}>{action.label}</BlueLink>}
    </div>
  );
}

function BlueLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="group text-secondary hover:text-primary inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold"
    >
      {children}
      <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
    </Link>
  );
}

function OrangeLink({
  href,
  children,
  label,
}: {
  href: string;
  children: ReactNode;
  label: string;
}) {
  return (
    <Link
      href={href}
      className="group text-primary mt-2.5 inline-flex items-center gap-1.5 text-sm font-semibold after:absolute after:inset-0"
    >
      {children}
      <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
      <span className="sr-only">: {label}</span>
    </Link>
  );
}

const card = "rounded-[8px] border border-border bg-white";
const dot = <span className="bg-border h-3.5 w-px" aria-hidden />;

/* ---------- Hero ---------- */

export function CityHero({ city }: { city: CityGuide }) {
  return (
    <section aria-labelledby="city-title" className="relative isolate overflow-hidden bg-[#14110d]">
      <div className="absolute inset-y-0 right-0 -z-20 w-full md:w-[70%]">
        <SmartImage
          src={city.hero}
          alt=""
          fill
          priority
          sizes="(min-width: 768px) 70vw, 100vw"
          className="object-cover object-[60%_50%]"
        />
      </div>
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,#14110d_0%,#14110d_28%,rgba(20,17,13,0.6)_36%,rgba(20,17,13,0)_50%)] max-md:bg-[#14110d]/75" />

      <Container className="pt-5 pb-8 md:min-h-[300px]">
        <nav aria-label="Breadcrumb">
          <ol className="flex items-center gap-2 text-xs font-medium text-white/85">
            <li>
              <Link href="/" className="hover:text-primary transition-colors">
                Home
              </Link>
            </li>
            <ChevronRight className="text-primary size-3.5" aria-hidden />
            <li>
              <Link href="/search" className="hover:text-primary transition-colors">
                Explore
              </Link>
            </li>
            <ChevronRight className="text-primary size-3.5" aria-hidden />
            <li>
              <Link href="/cities" className="hover:text-primary transition-colors">
                Cities
              </Link>
            </li>
          </ol>
        </nav>
        <h1
          id="city-title"
          className="font-display mt-5 text-6xl leading-[0.9] font-extrabold text-white uppercase md:text-[64px]"
        >
          Ride
          <br />
          <span className="text-primary">{city.name}.</span>
        </h1>
        <p className="mt-3 max-w-[340px] text-sm leading-snug text-white/95 md:text-base">
          {city.tagline}
        </p>
        <CitySearch />
      </Container>
    </section>
  );
}

/* ---------- City bar ---------- */

export function CityBar({ city }: { city: CityGuide }) {
  const others = guideCities.filter((c) => c.slug !== city.slug);
  return (
    <div className="border-border border-b bg-white">
      <Container className="flex items-center gap-6 py-3">
        <CitySwitcher current={city.name} />
        <nav aria-label="Other cities" className="no-scrollbar min-w-0 flex-1 overflow-x-auto">
          <ul className="flex items-center">
            {others.map((c, i) => (
              <li key={c.slug} className="flex items-center">
                <Link
                  href={`/cities/${c.slug}`}
                  className="font-display text-ink hover:text-primary px-5 text-xl font-semibold whitespace-nowrap transition-colors lg:px-9"
                >
                  {c.name}
                </Link>
                {i < others.length - 1 && <span className="bg-border h-4 w-px" aria-hidden />}
              </li>
            ))}
          </ul>
        </nav>
        <Link
          href="/cities"
          className="group font-display text-secondary hover:text-primary hidden shrink-0 items-center gap-1.5 text-xl font-semibold sm:inline-flex"
        >
          All cities
          <ArrowRight
            className="size-5 transition-transform group-hover:translate-x-0.5"
            aria-hidden
          />
        </Link>
      </Container>
    </div>
  );
}

/* ---------- Upcoming rides & events ---------- */

export function CityEvents({ city }: { city: CityGuide }) {
  return (
    <section aria-labelledby="city-events-title">
      <SectionTitle
        id="city-events-title"
        icon={CalendarDays}
        action={{ label: "View all", href: "/events" }}
      >
        Upcoming rides &amp; events
      </SectionTitle>
      <ul className="mt-4 grid gap-4 md:grid-cols-3">
        {city.events.map((e) => (
          <li key={e.title} className={cn(card, "group relative overflow-hidden")}>
            <div className="relative aspect-[320/174]">
              <SmartImage
                src={e.image}
                alt=""
                fill
                sizes="(min-width: 768px) 33vw, 100vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <p className="text-ink absolute top-2 left-3 w-11 rounded-[5px] bg-white py-1 text-center leading-none shadow-sm">
                <span className="block text-[10px] font-bold uppercase">{e.date.day}</span>
                <span className="font-display block text-2xl font-bold">{e.date.date}</span>
                <span className="block text-[10px] font-bold uppercase">{e.date.month}</span>
              </p>
              <span
                className={cn(
                  "absolute top-3 left-16 inline-flex items-center gap-1 rounded-[5px] px-2 py-0.5 text-xs font-semibold text-white",
                  e.kind === "ride" ? "bg-primary" : "bg-[#1c6fe0]",
                )}
              >
                {e.kind === "ride" ? (
                  <MotorcycleIcon className="size-4" />
                ) : (
                  <UsersRound className="size-3.5" aria-hidden />
                )}
                {e.kind === "ride" ? "Ride" : "Event"}
              </span>
            </div>
            <div className="px-4 pt-2.5 pb-3">
              <h3 className="font-display text-ink text-[22px] leading-tight font-bold">
                {e.title}
              </h3>
              <p className="text-ink mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
                <span className="flex items-center gap-1.5">
                  <MapPin className="size-4" aria-hidden />
                  {e.route ? (
                    <>
                      {e.route[0]} <ArrowRight className="size-3.5" aria-label="to" /> {e.route[1]}
                    </>
                  ) : (
                    e.meta[0]
                  )}
                </span>
                {(e.route ? e.meta : e.meta.slice(1)).map((m) => (
                  <span key={m} className="flex items-center gap-3">
                    {dot}
                    {m}
                  </span>
                ))}
              </p>
              <OrangeLink href="/events" label={e.title}>
                View details
              </OrangeLink>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ---------- Clubs + local riders ---------- */

export function CityCommunity({ city }: { city: CityGuide }) {
  return (
    <div className="grid gap-5 lg:grid-cols-2">
      <section aria-labelledby="city-clubs-title" className={cn(card, "px-3 pt-3 pb-4")}>
        <SectionTitle
          id="city-clubs-title"
          icon={UsersRound}
          action={{ label: "View all clubs", href: "/clubs" }}
          className="border-border border-b pb-2.5 [&_h2_span]:text-[28px]"
        >
          Riding clubs
        </SectionTitle>
        <ul className="mt-4 grid grid-cols-3 gap-3 text-center">
          {city.clubs.map((c) => (
            <li key={c.name} className="group relative flex flex-col items-center">
              <span className="relative size-24 overflow-hidden rounded-full">
                <SmartImage
                  src={c.logo}
                  alt=""
                  fill
                  sizes="96px"
                  className="scale-[1.04] object-cover"
                />
              </span>
              <h3 className="font-display text-ink mt-2 text-xl leading-tight font-bold">
                {c.name}
              </h3>
              <p className="text-ink mt-1 text-xs leading-snug">{c.tags.join(" • ")}</p>
              <Link href="/clubs" className="text-primary mt-2.5 after:absolute after:inset-0">
                <ArrowRight
                  className="size-5 transition-transform group-hover:translate-x-0.5"
                  aria-hidden
                />
                <span className="sr-only">View {c.name}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="city-riders-title" className={cn(card, "px-3 pt-3 pb-2")}>
        <SectionTitle
          id="city-riders-title"
          icon={HardHat}
          action={{ label: "View all riders", href: "/riders" }}
          className="border-border border-b pb-2.5 [&_h2_span]:text-[28px]"
        >
          Local riders
        </SectionTitle>
        <ul className="divide-border divide-y px-4">
          {city.riders.map((r) => (
            <li key={r.name} className="group relative flex items-center gap-5 py-2">
              <span className="relative size-[58px] shrink-0 overflow-hidden rounded-full">
                <SmartImage
                  src={r.avatar}
                  alt=""
                  fill
                  sizes="58px"
                  className="scale-110 object-cover"
                />
              </span>
              <div className="min-w-0 flex-1">
                <h3 className="font-display text-ink text-xl font-bold">
                  <Link href="/riders" className="after:absolute after:inset-0">
                    {r.name}
                  </Link>
                </h3>
                <p className="text-ink text-xs">{r.tags.join(" • ")}</p>
              </div>
              <ChevronRight
                className="text-ink group-hover:text-primary size-5 shrink-0 transition-colors"
                aria-hidden
              />
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

/* ---------- Popular trails ---------- */

const trailIcons = { scenic: Route, hill: Route, waterfall: Waves } satisfies Record<
  string,
  LucideIcon
>;

export function CityTrails({ city }: { city: CityGuide }) {
  return (
    <section aria-labelledby="city-trails-title">
      <SectionTitle
        id="city-trails-title"
        icon={Mountain}
        action={{ label: "View all trails", href: "/trails" }}
      >
        Popular trails nearby
      </SectionTitle>
      <ul className="mt-3 grid gap-4 md:grid-cols-3">
        {city.trails.map((t) => {
          const Icon = trailIcons[t.icon];
          return (
            <li key={t.name} className={cn(card, "group relative overflow-hidden")}>
              <div className="relative aspect-[320/116]">
                <SmartImage
                  src={t.image}
                  alt=""
                  fill
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="px-4 pt-1.5 pb-3">
                <h3 className="font-display text-ink text-[22px] font-bold">{t.name}</h3>
                <p className="text-ink flex flex-wrap items-center gap-x-3 text-xs">
                  <span className="flex items-center gap-1.5">
                    <Icon className="size-4" aria-hidden /> {t.kind}
                  </span>
                  {dot}
                  {t.distance}
                </p>
                <OrangeLink href="/trails" label={t.name}>
                  View trail
                </OrangeLink>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

/* ---------- Stores & services ---------- */

const storeIcons = {
  gear: ShoppingBag,
  service: Settings,
  rentals: MotorcycleIcon,
} satisfies Record<string, IconType>;

export function CityStores({ city }: { city: CityGuide }) {
  return (
    <section aria-labelledby="city-stores-title">
      <SectionTitle id="city-stores-title" icon={Wrench}>
        Stores &amp; services
      </SectionTitle>
      <ul className="mt-4 grid gap-4 md:grid-cols-3">
        {city.stores.map((s) => {
          const Icon = storeIcons[s.icon];
          return (
            <li
              key={s.title}
              className="group relative aspect-[320/146] overflow-hidden rounded-[8px] bg-[#111]"
            >
              <SmartImage
                src={s.image}
                alt=""
                fill
                sizes="(min-width: 768px) 33vw, 100vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-x-0 bottom-0 flex items-center gap-3 bg-[linear-gradient(0deg,rgba(10,10,10,0.92)_0%,rgba(10,10,10,0.6)_65%,transparent_100%)] px-4 pt-8 pb-3 text-white">
                <Icon className="size-6 shrink-0" strokeWidth={1.8} aria-hidden />
                <div className="min-w-0 flex-1">
                  <h3 className="font-display text-xl leading-tight font-bold text-white">
                    <Link href={s.href} className="after:absolute after:inset-0">
                      {s.title}
                    </Link>
                  </h3>
                  <p className="text-xs text-white/90">{s.text}</p>
                </div>
                <ArrowRight
                  className="size-5 shrink-0 transition-transform group-hover:translate-x-0.5"
                  aria-hidden
                />
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

/* ---------- Ride with your city ---------- */

export function CityCta({ city }: { city: CityGuide }) {
  return (
    <section
      aria-labelledby="city-cta-title"
      className="relative isolate overflow-hidden bg-[#1c1712]"
    >
      <div className="absolute inset-y-0 left-[20%] -z-20 hidden w-[52%] [mask-image:linear-gradient(90deg,transparent,#000_20%,#000_80%,transparent)] md:block">
        <SmartImage
          src={city.cta}
          alt=""
          fill
          sizes="52vw"
          className="object-cover object-[50%_60%]"
        />
      </div>
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_45%_20%,rgba(255,140,50,0.35),transparent_55%)] max-md:bg-[#1c1712]" />
      <Container className="flex flex-col items-start justify-between gap-5 py-5 md:flex-row md:items-center">
        <div>
          <h2
            id="city-cta-title"
            className="font-display text-4xl leading-none font-extrabold text-white uppercase drop-shadow md:text-[40px]"
          >
            Ride with your city.
          </h2>
          <p className="mt-1.5 text-base font-medium text-white drop-shadow">
            Join rides and clubs on The Good Biker app.
          </p>
        </div>
        <StoreBadges />
      </Container>
    </section>
  );
}
